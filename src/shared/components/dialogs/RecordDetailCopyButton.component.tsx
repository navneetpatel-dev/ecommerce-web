"use client";
import { Check, Copy } from "lucide-react";
import { cn } from "@/shared/utils/dom/cn";
import { useRecordDetailCopy } from "@/shared/hooks/dialogs/useRecordDetailCopy.hook";
import { recordCopyStyles as styles } from "@/shared/styles/dialogs/recordCopy.styles";

interface RecordDetailCopyButtonProps {
  value: string;
  className?: string;
  label?: string;
}
export function RecordDetailCopyButton({
  value,
  className,
  label = "Copy to clipboard",
}: RecordDetailCopyButtonProps) {
  const view = useRecordDetailCopy(value);
  return (
    <button
      type="button"
      onClick={view.handleCopy}
      aria-label={label}
      title={
        view.failed
          ? "Copy failed. Please try again."
          : view.copied
            ? "Copied!"
            : label
      }
      className={cn(styles.button, view.copied && styles.copied, className)}
    >
      {view.copied ? (
        <Check className={styles.icon} strokeWidth={2.5} />
      ) : (
        <Copy className={styles.icon} strokeWidth={2} />
      )}
    </button>
  );
}
