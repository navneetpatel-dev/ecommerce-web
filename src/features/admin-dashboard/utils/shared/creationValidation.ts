import { humanizeKey } from "@/shared/utils/formatting/recordDetails";

export function creationValidationMessage(
  issues: readonly { path: PropertyKey[]; message: string }[],
  labels: Record<string, string>,
) {
  const messages = [
    ...new Set(
      issues.map((issue) => {
        const key = String(issue.path[0] ?? "form");
        return `${labels[key] ?? humanizeKey(key)}: ${issue.message}`;
      }),
    ),
  ];
  return messages.length
    ? `Complete or correct these fields:\n${messages.join("\n")}`
    : null;
}
