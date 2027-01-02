import { BitString } from "asn1js";
import { Certificate, CertificateChainValidationEngine, CertificateRevocationList, CRLDistributionPoints,
  id_CRLDistributionPoints, id_IssuingDistributionPoint, id_KeyUsage, type SignedData } from "pkijs";

export interface CertificateChecks {
  root?: string;
  revocation: "revoked" | "clear" | "unknown";
  urls: string[];
}

function permits(cert: Certificate, mask: number) {
  const usage = cert.extensions?.find(ext => ext.extnID === id_KeyUsage);
  return !usage || (usage.parsedValue instanceof BitString && !!(usage.parsedValue.valueBlock.valueHexView[0] & mask));
}

function distributionPoint(cert: Certificate) {
  const points = cert.extensions?.find(ext => ext.extnID === id_CRLDistributionPoints)?.parsedValue;
  if (!(points instanceof CRLDistributionPoints)) return;
  for (const point of points.distributionPoints) {
    if (point.reasons || point.cRLIssuer || !Array.isArray(point.distributionPoint)) continue;
    for (const name of point.distributionPoint) {
      if (name.type !== 6 || typeof name.value !== "string" || name.value.length > 2048) continue;
      try {
        const url = new URL(name.value);
        if (["https:", "http:"].includes(url.protocol) && !url.port && !url.username && !url.password) return url.href;
      } catch { /* Try the next distribution point. */ }
    }
  }
}

async function checkLists(cert: Certificate, issuer: Certificate, lists: CertificateRevocationList[]) {
  let clear = false;
  if (!permits(issuer, 0x02)) return "unknown";
  for (const list of lists) {
    // Only complete, direct CRLs can establish that a serial number is absent.
    if (!list.issuer.isEqual(issuer.subject) || !list.nextUpdate ||
        !(+list.thisUpdate.value <= Date.now() && Date.now() < +list.nextUpdate.value) ||
        list.crlExtensions?.extensions.some(ext => ext.critical || ext.extnID === id_IssuingDistributionPoint || ext.extnID === "2.5.29.27") ||
        list.revokedCertificates?.some(entry => entry.crlEntryExtensions?.extensions.some(ext => ext.critical || ext.extnID === "2.5.29.29"))) continue;
    if (!await list.verify({ issuerCertificate: issuer }).catch(() => false)) continue;
    if (list.isCertificateRevoked(cert)) return "revoked";
    clear = true;
  }
  return clear ? "clear" : "unknown";
}

export function validationContext(roots: Uint8Array[], downloads: Uint8Array[]) {
  const trustedCerts = roots.flatMap(bytes => {
    try { return [Certificate.fromBER(bytes.slice())]; } catch { return []; }
  });
  const downloaded = downloads.flatMap(bytes => {
    try { return [CertificateRevocationList.fromBER(bytes.slice())]; } catch { return []; }
  });

  return async (leaf: Certificate, signed: SignedData): Promise<CertificateChecks> => {
    const checks: CertificateChecks = { revocation: "unknown", urls: [] };
    if (!trustedCerts.length || !permits(leaf, 0xc0)) return checks;
    const intermediates = signed.certificates?.filter((item): item is Certificate => item instanceof Certificate && item !== leaf) ?? [];
    if (intermediates.length > 32) return checks;
    // The CMS can supply intermediates, never trust anchors. PKIjs expects the leaf last.
    let budget = 64;
    const engine = new CertificateChainValidationEngine({
      trustedCerts, certs: [...intermediates, leaf],
      findIssuer: (cert, chain, crypto) => --budget > 0 ? chain.defaultFindIssuer(cert, chain, crypto) : Promise.resolve([]),
    });
    const result = await engine.verify();
    const path = result.certificatePath;
    if (!result.result || !path || path[0] !== leaf || path.length < 2 || path.length > 10) return checks;
    const root = path[path.length - 1];
    if (!trustedCerts.some(ca => ca.tbsView.length === root.tbsView.length &&
        ca.tbsView.every((byte, i) => byte === root.tbsView[i]))) return checks;
    checks.root = root.subject.typesAndValues.map(attr => {
      const value = attr.value.valueBlock;
      return "value" in value ? String(value.value) : "";
    }).filter(Boolean).join(", ");
    const lists = [...(signed.crls ?? []).filter((item): item is CertificateRevocationList => item instanceof CertificateRevocationList), ...downloaded];
    checks.revocation = "clear";
    for (let i = 0; i < path.length - 1; i++) {
      const status = await checkLists(path[i], path[i + 1], lists);
      if (status === "revoked") return { ...checks, revocation: "revoked", urls: [] };
      if (status === "unknown") {
        checks.revocation = "unknown";
        const url = distributionPoint(path[i]);
        if (url && !checks.urls.includes(url)) checks.urls.push(url);
      }
    }
    return checks;
  };
}
