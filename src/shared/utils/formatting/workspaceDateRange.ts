export function formatWorkspaceDate(value: string): string {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-IN", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
  });
}

export function formatWorkspaceDateRange(from: string, to: string): string {
  return `${formatWorkspaceDate(from)} – ${formatWorkspaceDate(to)}`;
}
