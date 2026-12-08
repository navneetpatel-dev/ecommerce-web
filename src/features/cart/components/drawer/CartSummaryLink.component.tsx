import Link from "next/link";
import { LABELS } from "@/shared/constants/labels";
import { Button } from "@/shared/components/ui/button";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { cartDrawerStyles as styles } from "../../styles/drawer/cartDrawer.styles";

interface CartSummaryLinkProps {
  href: string;
  label: string;
  disabled: boolean;
  onClose: () => void;
  variant?: "default" | "outline";
}

export function CartSummaryLink({
  href,
  label,
  disabled,
  onClose,
  variant = "default",
}: CartSummaryLinkProps) {
  const linkButton = disabled ? (
    <Button
      type="button"
      variant={variant}
      className={styles.fullWidthButton}
      disabled
    >
      {label}
    </Button>
  ) : (
    <Button asChild variant={variant} className={styles.fullWidthButton}>
      <Link href={href} onClick={onClose}>
        {label}
      </Link>
    </Button>
  );

  return (
    <DisabledActionHint
      disabled={disabled}
      message={LABELS.cartUpdatingActionHint}
      block
    >
      {linkButton}
    </DisabledActionHint>
  );
}
