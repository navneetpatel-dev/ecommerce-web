import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LABELS } from "@/shared/constants/labels";
import { Button } from "@/shared/components/ui/button";
import { checkoutStepActionsStyles } from "../../styles/page-view/checkoutStepActions.styles";

export type CheckoutBackActionProps = {
  label: string;
  compactOnMobile?: boolean;
} & (
  | { href: string; onClick?: never; disabled?: never }
  | { href?: never; onClick: () => void; disabled?: boolean }
);

export function CheckoutBackAction({
  label,
  compactOnMobile,
  href,
  onClick,
  disabled,
}: CheckoutBackActionProps) {
  const content = (
    <>
      <ArrowLeft size={16} aria-hidden />
      {compactOnMobile ? (
        <>
          <span className={checkoutStepActionsStyles.shortLabel}>
            {LABELS.checkoutBack}
          </span>
          <span className={checkoutStepActionsStyles.longLabel}>{label}</span>
        </>
      ) : (
        label
      )}
    </>
  );

  if (href) {
    return (
      <Button
        asChild
        variant="outline"
        fullWidth="mobile"
        className={checkoutStepActionsStyles.button}
      >
        <Link href={href} aria-label={label}>
          {content}
        </Link>
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant="outline"
      fullWidth="mobile"
      className={checkoutStepActionsStyles.button}
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
    >
      {content}
    </Button>
  );
}
