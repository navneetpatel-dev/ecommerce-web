import { ArrowRight } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/shared/components/ui/tooltip";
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
    <TooltipProvider delayDuration={150}>
      <Tooltip>
        <TooltipTrigger asChild>
          <span
            className={styles.submitWrap}
            tabIndex={disabled ? 0 : undefined}
            aria-disabled={disabled}
            aria-label={reason ? `${label} unavailable: ${reason}` : undefined}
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
          </span>
        </TooltipTrigger>
        {reason && (
          <TooltipContent
            side="top"
            align="end"
            collisionPadding={16}
            className={styles.disabledTooltip}
          >
            {reason}
          </TooltipContent>
        )}
      </Tooltip>
    </TooltipProvider>
  );
}
