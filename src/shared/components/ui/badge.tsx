import * as React from "react";
import { IconCloseButton } from "@/shared/components/ui/icon-close-button";
import { cn } from "@/shared/utils/dom/cn";
import { cva, type VariantProps } from "class-variance-authority";
import { LABELS } from "@/shared/constants/labels";
import { badgeStyles } from "../../styles/ui/badge.styles";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-body-sm font-medium transition-colors outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
  {
    variants: {
      variant: {
        default: "bg-line/60 text-ink",
        secondary: "bg-paper text-ink",
        destructive: "bg-danger-subtle text-danger",
        success: "bg-success-subtle text-success",
        outline: "border border-line text-ink",
        brand: "bg-brand-subtle text-brand",
        warning: "bg-warning-subtle text-warning font-semibold",
        filter: "rounded-full bg-brand-subtle text-brand gap-1 cursor-default",
        tag: "bg-line text-ink-muted",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  removable?: boolean;
  onRemove?: () => void;
}

function Badge({
  className,
  variant,
  removable,
  onRemove,
  children,
  ...props
}: BadgeProps) {
  if (variant === "filter" && removable && onRemove) {
    return (
      <span className={cn(badgeVariants({ variant }), className)} {...props}>
        {children}
        <IconCloseButton
          variant="inline"
          label={LABELS.remove}
          className={badgeStyles.removeButton}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
        />
      </span>
    );
  }

  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {children}
    </span>
  );
}

export { Badge, badgeVariants };
