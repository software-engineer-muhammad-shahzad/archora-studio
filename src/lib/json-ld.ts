/** Serialise JSON-LD safely for use in a <script> tag (escapes `<` to avoid XSS). */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\u003c");
}
