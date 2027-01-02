import { fromBER } from "asn1js";
import { validationContext, type CertificateChecks } from "./certificateChecks";
import { Certificate, ContentInfo, IssuerAndSerialNumber, SignedData, SignedDataVerifyError,
  id_ContentType_Data, id_ContentType_SignedData } from "pkijs";

// PDF.js currently types getSignatures() entries as object.
export interface PdfSignature {
  id: string;
  fieldName: string;
  subFilter: string | null;
  byteRange: number[];
  coversWholeDocument: boolean;
}

function certificateInfo(cert: Certificate) {
  const name = (dn: Certificate["subject"]) => dn.typesAndValues.map(attr => {
    const value = attr.value.valueBlock;
    return "value" in value ? String(value.value) : "";
  }).filter(Boolean).join(", ");
  return {
    subject: name(cert.subject), issuer: name(cert.issuer),
    serial: Array.from(cert.serialNumber.valueBlock.valueHexView, b => b.toString(16).padStart(2, "0")).join(":"),
    from: cert.notBefore.value, until: cert.notAfter.value,
  };
}

export interface SignatureResult {
  status: "match" | "invalid" | "unknown";
  certificate?: ReturnType<typeof certificateInfo>;
  checks?: CertificateChecks;
}

async function verify(bytes: Uint8Array, sig: PdfSignature, validate: ReturnType<typeof validationContext>): Promise<SignatureResult> {
  const unknown: SignatureResult = { status: "unknown" };
  const [start, left, right, length] = sig.byteRange;
  if (start !== 0 || left <= 0 || right <= left || length <= 0 || right + length > bytes.length ||
      right - left > 8 * 1024 * 1024) return unknown;

  // Only the hexadecimal /Contents string may be omitted from the signed bytes.
  const decoder = new TextDecoder("latin1");
  if (!/\/Contents\s*$/.test(decoder.decode(bytes.subarray(Math.max(0, left - 256), left)))) return unknown;
  const gap = decoder.decode(bytes.subarray(left, right)).replace(/[\t\n\f\r ]/g, "");
  if (!/^<[\da-f]+>$/i.test(gap) || gap.length % 2) return unknown;
  const der = new Uint8Array((gap.length - 2) / 2);
  for (let i = 0; i < der.length; i++) der[i] = parseInt(gap.slice(1 + 2 * i, 3 + 2 * i), 16);
  const parsed = fromBER(der);
  if (parsed.offset < 0 || der.subarray(parsed.offset).some(byte => byte !== 0)) return unknown;
  const cms = new ContentInfo({ schema: parsed.result });
  if (cms.contentType !== id_ContentType_SignedData) return unknown;
  const signed = new SignedData({ schema: cms.content });
  if (signed.signerInfos.length !== 1) return unknown;
  // Unsupported formats may still identify their signer. Never assume the first certificate is theirs.
  const sid = signed.signerInfos[0].sid;
  if (sid instanceof IssuerAndSerialNumber) {
    const cert = signed.certificates?.find(item => item instanceof Certificate &&
      item.issuer.isEqual(sid.issuer) && item.serialNumber.isEqual(sid.serialNumber));
    if (cert instanceof Certificate) unknown.certificate = certificateInfo(cert);
  }
  // An embedded payload would cause CMS verification to ignore the PDF bytes.
  if (signed.encapContentInfo.eContent ||
      signed.encapContentInfo.eContentType !== id_ContentType_Data ||
      !["adbe.pkcs7.detached", "ETSI.CAdES.detached"].includes(sig.subFilter ?? "")) return unknown;

  const data = new Uint8Array(left + length);
  data.set(bytes.subarray(0, left));
  data.set(bytes.subarray(right, right + length), left);
  let signer: Certificate | null | undefined;
  let status: SignatureResult["status"];
  try {
    const result = await signed.verify({ signer: 0, data: data.buffer, extendedMode: true, checkChain: false });
    status = result.signatureVerified ? "match" : "invalid";
    signer = result.signerCertificate;
  } catch (error) {
    if (!(error instanceof SignedDataVerifyError)) return unknown;
    // PKIjs code 15 is a signed message digest mismatch. Unsupported algorithms are inconclusive.
    status = error.code === 15 ? "invalid" : "unknown";
    signer = error.signerCertificate;
  }
  if (!signer) return { ...unknown, status };
  const checks = await validate(signer, signed).catch(() => undefined);
  return { status, certificate: certificateInfo(signer), checks };
}

self.onmessage = async ({ data }: MessageEvent<{
  bytes: Uint8Array; signatures: PdfSignature[]; roots: Uint8Array[]; lists: Uint8Array[];
}>) => {
  const validate = validationContext(data.roots, data.lists);
  // Process revisions sequentially so only one extra copy of the signed ranges is in memory.
  for (const sig of data.signatures) {
    const result = await verify(data.bytes, sig, validate).catch(() => ({ status: "unknown" }));
    self.postMessage({ id: sig.id, result });
  }
};
