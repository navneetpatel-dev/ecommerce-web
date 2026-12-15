import { CURRENCY_SYMBOL } from "../formatting/orderFormat";

// Standard PDF Helvetica glyph advance widths for printable ASCII, in font units.
const regularWidths = [
  278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278,
  278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584,
  584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556,
  833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278,
  278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222,
  500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500,
  500, 334, 260, 334, 584,
];
const boldWidths = [
  278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278,
  278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584,
  584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611,
  833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333,
  278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278,
  556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556,
  500, 389, 280, 389, 584,
];

export const PDF_TABLE_FONT_SIZE = 8;
export const PDF_TABLE_LINE_HEIGHT = 10;

const winAnsi = new TextDecoder("windows-1252");
const pdfCurrencyPattern = new RegExp(`${CURRENCY_SYMBOL}\\s*`, "g");
const extendedCodes = new Map(
  Array.from(
    winAnsi.decode(Uint8Array.from({ length: 128 }, (_, i) => i + 128)),
    (character, i) => [character, i + 128] as const,
  ),
);

function displayPdfText(value: string): string {
  return value
    .normalize("NFC")
    .replace(pdfCurrencyPattern, "Rs ")
    .replace(/∞/g, "Unlimited")
    .replace(/[‐‑–—−]/g, "-");
}

function glyphWidth(character: string, bold: boolean): number {
  const advances = bold ? boldWidths : regularWidths;
  return advances[character.charCodeAt(0) - 32] ?? 1015;
}

export function measurePdfText(text: string, bold = false): number {
  return (
    (Array.from(displayPdfText(text)).reduce(
      (width, character) => width + glyphWidth(character, bold),
      0,
    ) *
      PDF_TABLE_FONT_SIZE) /
    1000
  );
}

export function escapePdfText(value: string): string {
  return displayPdfText(value)
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .replace(/[^\x20-\x7E]/gu, (character) => {
      const code = extendedCodes.get(character);
      return code === undefined
        ? "?"
        : `\\${code.toString(8).padStart(3, "0")}`;
    });
}

/** Wrap at word boundaries and split overlong tokens, such as invoice numbers. */
export function wrapPdfCell(
  text: string,
  width: number,
  bold: boolean,
): string[] {
  return displayPdfText(text)
    .split(/\r?\n/)
    .flatMap((line) =>
      wrapPdfLine(line.replace(/\s+/g, " ").trim(), width, bold),
    );
}

function wrapPdfLine(line: string, width: number, bold: boolean): string[] {
  const value = Array.from(line);
  const available = (width * 1000) / PDF_TABLE_FONT_SIZE;
  const lines: string[] = [];
  let start = 0;
  let cursor = 0;
  let lastSpace = -1;
  let used = 0;

  while (cursor < value.length) {
    const nextWidth = glyphWidth(value[cursor]!, bold);
    if (cursor > start && used + nextWidth > available) {
      const end =
        value[cursor] === " " ? cursor : lastSpace > start ? lastSpace : cursor;
      lines.push(value.slice(start, end).join(""));
      cursor = value[end] === " " ? end + 1 : end;
      start = cursor;
      lastSpace = -1;
      used = 0;
      continue;
    }
    if (value[cursor] === " ") lastSpace = cursor;
    used += nextWidth;
    cursor += 1;
  }

  if (start < value.length) lines.push(value.slice(start).join(""));
  return lines.length ? lines : [""];
}
