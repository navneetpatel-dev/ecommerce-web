import { ArrowRight } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { appDialogStyles as styles } from "@/shared/styles/dialogs/appDialog.styles";

export interface AppDialogSubmitButtonProps {
  label: string;
  disabled?: boolean;
  submitting?: boolean;
  reason?: string | null;
  formId?: string;
  variant?: "default" | "destructive";
  showArrow?: boolean;
  onClick?: () => void;
}

/**
 * Primary action button for AppDialog footers, wrapping disabled states in an
 * accessible tooltip that explains why submission is currently unavailable.
 */
export function AppDialogSubmitButton({
  label,
  disabled = false,
  submitting = false,
  reason = null,
  formId,
  variant = "default",
  showArrow = true,
  onClick,
}: AppDialogSubmitButtonProps) {
  const isDisabled = disabled || submitting;
  return (
    <DisabledActionHint
      disabled={isDisabled}
      message={reason ?? ""}
      ariaLabel={reason ? `${label} unavailable: ${reason}` : undefined}
      className={styles.submitWrap}
      align="end"
      tooltipClassName={styles.disabledTooltip}
    >
      <Button
        type={onClick ? "button" : "submit"}
        form={formId}
        variant={variant}
        className={styles.submit}
        loading={submitting}
        disabled={isDisabled}
        onClick={onClick}
      >
        {label}
        {showArrow ? (
          <ArrowRight className={styles.buttonIcon} aria-hidden />
        ) : null}
      </Button>
    </DisabledActionHint>
  );
}
