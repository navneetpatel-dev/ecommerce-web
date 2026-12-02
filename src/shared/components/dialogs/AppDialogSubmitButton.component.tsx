import { ArrowRight } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/shared/components/ui/tooltip";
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
    <TooltipProvider delayDuration={150}>
      <Tooltip>
        <TooltipTrigger asChild>
          <span
            className={styles.submitWrap}
            tabIndex={isDisabled ? 0 : undefined}
            aria-disabled={isDisabled}
            aria-label={reason ? `${label} unavailable: ${reason}` : undefined}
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
          </span>
        </TooltipTrigger>
        {reason ? (
          <TooltipContent
            side="top"
            align="end"
            collisionPadding={16}
            className={styles.disabledTooltip}
          >
            {reason}
          </TooltipContent>
        ) : null}
      </Tooltip>
    </TooltipProvider>
  );
}
