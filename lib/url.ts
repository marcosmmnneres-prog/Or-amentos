/** Endereço http(s) seguro para abrir, ou null. Aceita "loja.com/x" e textos copiados de apps ("Olha isso https://..."). */
export function toUrl(text?: string | null): string | null {
  const t = (text || "").trim();
  if (!t) return null;
  const found = t.match(/https?:\/\/\S+/i)?.[0];
  try {
    const u = new URL(found || "https://" + t);
    return u.hostname.includes(".") ? u.href : null;
  } catch {
    return null;
  }
}
