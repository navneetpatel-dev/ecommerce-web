export function positionTablePdfColumns(
  count: number,
  preferredWidths: (number | undefined)[],
  tableWidth: number,
  margin: number,
) {
  const requested = Array.from(
    { length: count },
    (_, index) => preferredWidths[index] ?? 0,
  );
  const reserved = requested.reduce((sum, width) => sum + width, 0);
  const flexibleCount = requested.filter((width) => width === 0).length;
  const flexibleWidth = Math.max(
    36,
    (tableWidth - reserved) / Math.max(1, flexibleCount),
  );
  const widths = requested.map((width) => width || flexibleWidth);
  const scale = tableWidth / widths.reduce((sum, width) => sum + width, 0);

  let left = margin;
  return widths.map((width) => {
    const scaledWidth = width * scale;
    const x = left + 4;
    left += scaledWidth;
    return { x, contentWidth: Math.max(1, scaledWidth - 8) };
  });
}
