const regexEscape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function parseDelimiters(header) {
  if (header.startsWith("[")) {
    const matches = [...header.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1]);
    if (matches.length === 0) {
      throw new Error("Delimiter list cannot be empty.");
    }
    return matches.map(regexEscape);
  }
  if (!header) throw new Error("Delimiter cannot be empty.");
  return [regexEscape(header)];
}
export { parseDelimiters };
