import { useEffect, useState } from "react";
import type { PDFDocumentProxy } from "./pdf";
import { LOCALE, t } from "./i18n";
import type { PdfSignature, SignatureResult } from "./signatures.worker";
import "./signature-panel.css";

function label(result?: SignatureResult) {
  if (!result) return "…";
  if (result.status === "match") return t("Signed data verified");
  if (result.status === "invalid") return t("Invalid signature");
  return t("Unable to verify");
}

function revocation(result?: SignatureResult) {
  if (result?.checks?.revocation === "revoked") return t("Revoked");
  if (result?.checks?.revocation === "clear") return t("Not revoked");
  return t("Unable to verify");
}

export function SignaturePanel({ pdf, hidden, changed }: { pdf: PDFDocumentProxy; hidden: boolean; changed: boolean }) {
  const [signatures, setSignatures] = useState<PdfSignature[]>([]);
  const [results, setResults] = useState<Record<string, SignatureResult>>({});
  const [failed, setFailed] = useState(false);
  const [lists, setLists] = useState(new Map<string, Uint8Array>());
  const [downloading, setDownloading] = useState(false);
  const [attempted, setAttempted] = useState(false);

  const checkOnline = async (urls: string[]) => {
    const desktop = window.folioDesktop;
    if (!desktop || downloading) return;
    setDownloading(true);
    const responses = await Promise.all(urls.map(url => desktop.downloadCrl(url).catch(() => null)));
    setDownloading(false);
    setAttempted(true);
    setFailed(false);
    setResults({});
    setLists(previous => {
      const next = new Map(previous);
      responses.forEach((bytes, i) => { if (bytes) next.set(urls[i], bytes); });
      return next;
    });
  };

  useEffect(() => {
    let stopped = false;
    let worker: Worker | undefined;
    const fail = () => {
      worker?.terminate();
      if (!stopped) setFailed(true);
    };
    void (async () => {
      const entries = await pdf.getSignatures() as PdfSignature[] | null;
      if (stopped || !entries?.length) return;
      setSignatures(entries);
      const [bytes, roots] = await Promise.all([pdf.getData(), window.folioDesktop?.certificateRoots().catch(() => []) ?? []]);
      if (stopped) return;
      worker = new Worker(new URL("./signatures.worker.ts", import.meta.url), { type: "module" });
      worker.onerror = fail;
      let remaining = entries.length;
      worker.onmessage = ({ data }: MessageEvent<{ id: string; result: SignatureResult }>) => {
        if (stopped) return;
        setResults(prev => ({ ...prev, [data.id]: data.result }));
        if (--remaining === 0) worker?.terminate();
      };
      worker.postMessage({ bytes, signatures: entries, roots, lists: Array.from(lists.values()) }, [bytes.buffer]);
    })().catch(fail);
    return () => { stopped = true; worker?.terminate(); };
  }, [pdf, lists]);

  if (!signatures.length) return null;
  const rows = signatures.map(sig => ({ sig, result: results[sig.id] ?? (failed ? { status: "unknown" } as SignatureResult : undefined) }));
  const invalid = rows.some(row => row.result?.status === "invalid");
  const revoked = rows.some(row => row.result?.checks?.revocation === "revoked");
  const untrusted = rows.some(row => row.result && !row.result.checks?.root);
  const incomplete = rows.some(row => row.result && row.result.checks?.revocation !== "clear");
  const urls = [...new Set(rows.flatMap(row => row.result?.status === "match" ? row.result.checks?.urls ?? [] : []))].slice(0, 4);
  const summary = invalid ? t("Invalid signature") : rows.some(row => row.result?.status === "unknown")
    ? t("Unable to verify") : rows.every(row => row.result) ? t("Signed data verified") : "…";

  return (
    <details className="digital-signatures" hidden={hidden}>
      <summary>
        <strong>{t("Digital signatures")} ({rows.length})</strong>
        <span role="status" className={invalid ? "sig-warning" : ""}>{summary}</span>
        {(revoked || incomplete) && <span className="sig-warning">
          {untrusted && !revoked ? t("Trusted system CA") : t("Revocation")} · {revoked ? t("Revoked") : t("Unable to verify")}
        </span>}
        {(changed || rows.some(row => !row.sig.coversWholeDocument)) && <span className="sig-warning">{t("Later changes")}</span>}
      </summary>
      <div className="sig-list">
        {urls.length > 0 && <p>
          <button type="button" className="link" disabled={downloading} onClick={() => void checkOnline(urls)}>
            {downloading ? "…" : t("Download revocation lists")}
          </button>{" "}
          <bdi>{[...new Set(urls.map(url => new URL(url).hostname))].join(", ")}</bdi>
          {attempted && !downloading && <span className="sig-warning">{t("Unable to verify")}</span>}
        </p>}
        {rows.map(({ sig, result }) => {
          const cert = result?.certificate;
          return (
            <article key={sig.id}>
              <strong><bdi>{cert?.subject || sig.fieldName || sig.subFilter}</bdi></strong>
              <span className={result?.status === "invalid" ? "sig-warning" : ""}>{label(result)}</span>
              {(changed || !sig.coversWholeDocument) && <span className="sig-warning">{t("Later changes")}</span>}
              <small>{sig.subFilter}</small>
              {cert && <dl>
                <dt>{t("Issuer")}</dt><dd><bdi>{cert.issuer}</bdi></dd>
                <dt>{t("Trusted system CA")}</dt>
                <dd className={result?.checks?.root ? "" : "sig-warning"}><bdi>{result?.checks?.root || t("Unable to verify")}</bdi></dd>
                <dt>{t("Revocation")}</dt>
                <dd className={result?.checks?.revocation === "clear" ? "" : "sig-warning"}>{revocation(result)}</dd>
                <dt>{t("Certificate validity")}</dt>
                <dd className={Date.now() < +cert.from || Date.now() > +cert.until ? "sig-warning" : ""}>
                  {cert.from.toLocaleString(LOCALE)} – {cert.until.toLocaleString(LOCALE)}
                </dd>
                <dt>{t("Serial number")}</dt><dd><code>{cert.serial}</code></dd>
              </dl>}
            </article>
          );
        })}
      </div>
    </details>
  );
}
