"use client";

import { useMobileRailHeight } from "@/shared/hooks/ui/useMobileRailHeight.hook";
import { ArrowRight } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { LABELS } from "@/shared/constants/labels";
import {
  CheckoutBackAction,
  type CheckoutBackActionProps,
} from "./CheckoutBackAction.component";
import { checkoutStepActionsStyles as styles } from "../../styles/page-view/checkoutStepActions.styles";

interface CheckoutStepActionsProps {
  back: CheckoutBackActionProps;
  label: string;
  mobileLabel?: string;
  onContinue: () => void;
  disabled?: boolean;
  disabledHint?: string;
  loading?: boolean;
}

export function CheckoutStepActions({
  back,
  label,
  mobileLabel = LABELS.checkoutContinue,
  onContinue,
  disabled = false,
  disabledHint = "",
  loading = false,
}: CheckoutStepActionsProps) {
  const railRef = useMobileRailHeight("purchase");

  return (
    <div className={styles.clearance}>
      <div ref={railRef} data-sticky-purchase-bar className={styles.bar}>
        <CheckoutBackAction {...back} compactOnMobile />
        <DisabledActionHint disabled={disabled} message={disabledHint} block>
          <Button
            type="button"
            size="lg"
            fullWidth
            className={styles.button}
            aria-label={label}
            onClick={onContinue}
            disabled={disabled}
            loading={loading}
          >
            <span className={styles.shortLabel}>{mobileLabel}</span>
            <span className={styles.longLabel}>{label}</span>
            <ArrowRight size={16} aria-hidden />
          </Button>
        </DisabledActionHint>
      </div>
    </div>
  );
}
