import { LABELS } from "@/shared/constants/labels";

/** A yes/no filter's stored values read as words. */
export function formatChoice(choice: string): string {
  if (choice === "true") return LABELS.variantChoiceYes;
  if (choice === "false") return LABELS.variantChoiceNo;
  return choice;
}
