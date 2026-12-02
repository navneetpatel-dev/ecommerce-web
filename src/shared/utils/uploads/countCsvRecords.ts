/** Count logical CSV records; quoted descriptions can contain physical newlines. */
export function countCsvRecords(text: string): number {
  let quoted = false,
    nonempty = false,
    count = 0,
    atStart = true;
  const source = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < source.length; i++) {
    const ch = source[i];
    if (quoted) {
      if (ch === '"') {
        if (source[i + 1] === '"') i++;
        else quoted = false;
      }
      nonempty = true;
    } else if (ch === '"' && atStart) {
      quoted = true;
      nonempty = true;
      atStart = false;
    } else if (ch === ",") {
      atStart = true;
    } else if (ch === "\n" || ch === "\r") {
      if (nonempty) count++;
      nonempty = false;
      atStart = true;
    } else if (ch?.trim()) {
      nonempty = true;
      atStart = false;
    }
  }
  if (nonempty) count++;
  return count;
}
