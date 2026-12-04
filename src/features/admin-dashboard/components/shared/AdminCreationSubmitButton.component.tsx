import { ArrowRight } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { adminCreationDialogStyles as styles } from "../../styles/shared/adminCreationDialog.styles";

export function AdminCreationSubmitButton({
  label,
  disabled,
  submitting,
  reason,
}: {
  label: string;
  disabled: boolean;
  submitting: boolean;
  reason: string | null;
}) {
  return (
    <DisabledActionHint
      disabled={disabled || submitting}
      message={reason ?? ""}
      ariaLabel={reason ? `${label} unavailable: ${reason}` : undefined}
      className={styles.submitWrap}
      align="end"
      tooltipClassName={styles.disabledTooltip}
    >
      <Button
        type="submit"
        className={styles.submit}
        loading={submitting}
        disabled={disabled}
      >
        {label}
        <ArrowRight className={styles.buttonIcon} aria-hidden />
      </Button>
    </DisabledActionHint>
  );
}
