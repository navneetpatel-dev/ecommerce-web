"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/shared/utils/dom/cn";
import { dropSizeStepsOverridden } from "@/shared/utils/dom/buttonSizeOverrides";
import { buttonStyles } from "../../styles/ui/button.styles";

const buttonVariants = cva(
  [
    "inline-flex box-border items-center justify-center gap-2 overflow-hidden",
    "whitespace-nowrap font-semibold leading-none cursor-pointer",
    // Press feedback lands with the finger, not on release.
    "transition-[color,background-color,border-color,box-shadow,opacity,scale] duration-150 ease-out",
    "motion-safe:active:scale-[0.97]",
    "touch-manipulation outline-none",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
    /* Locked control height — matches Input / Select on every breakpoint */
    "h-11 min-h-11 max-h-11 py-0",
  ].join(" "),
  {
    variants: {
      variant: {
        default:
          "border border-transparent bg-brand text-on-brand hover:bg-brand-hover active:bg-brand-pressed disabled:bg-disabled-fill disabled:text-disabled-text disabled:opacity-100",
        destructive:
          "border border-transparent bg-danger text-paper hover:bg-danger/90 active:bg-danger/80",
        /** Stronger edge so outline reads equal height to solid fills in dark mode. */
        outline:
          "border border-line-strong/50 bg-surface text-ink hover:border-line-strong hover:bg-brand-subtle hover:text-ink active:border-brand/60 active:bg-brand-subtle",
        secondary:
          "border border-line-strong/50 bg-surface text-ink hover:border-line-strong hover:bg-brand-subtle active:border-brand/60",
        ghost:
          "border border-transparent hover:bg-brand-subtle hover:text-ink active:bg-brand/15",
        link: "border border-transparent text-brand underline-offset-4 hover:underline",
      },
      size: {
        /**
         * Project control height is fixed at 44px for all sizes.
         * Size only changes horizontal padding / icon density.
         * Table row menus override via TABLE_ROW_MENU_BUTTON_LAYOUT.
         */
        default:
          "rounded-md px-4 text-[0.875rem] sm:px-5 sm:text-body [&_svg]:!size-4",
        sm: "rounded-md px-4 text-[0.875rem] sm:px-5 sm:text-body [&_svg]:!size-4",
        lg: "rounded-md px-4 text-[0.875rem] sm:px-5 sm:text-body [&_svg]:!size-4",
        icon: "w-11 shrink-0 rounded-md px-0 [&_svg]:!size-4",
        "icon-sm": "w-11 shrink-0 rounded-md px-0 [&_svg]:!size-4",
      },
      fullWidth: {
        true: "w-full",
        /** Full width below `sm`, intrinsic width from `sm` up — use in toolbars / page actions. */
        mobile: "w-full sm:w-auto",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  fullWidth?: boolean | "mobile";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading,
      fullWidth,
      children,
      disabled,
      type,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    /* Default to a non-submit button: native default is `submit`, which turns
       any future in-form usage without an explicit type into an accidental
       form submission. In-form submit buttons declare type="submit". */
    const resolvedType = asChild ? type : (type ?? "button");
    const resolvedFullWidth =
      fullWidth === true ? true : fullWidth === "mobile" ? "mobile" : undefined;

    const spinner = (
      <svg className={buttonStyles.spinnerSvg} viewBox="0 0 24 24" aria-hidden>
        <circle
          className={buttonStyles.spinnerCircle}
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
        />
        <path
          className={buttonStyles.spinnerPath}
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        />
      </svg>
    );

    const isDisabled = disabled || loading;
    const ariaBusy = loading ? true : undefined;
    const dataSize = size ?? "default";
    const spinnerOrNull = loading ? spinner : null;
    const content = asChild ? (
      children
    ) : (
      <>
        {spinnerOrNull}
        {children}
      </>
    );

    return (
      <Comp
        className={cn(
          dropSizeStepsOverridden(
            buttonVariants({ variant, size, fullWidth: resolvedFullWidth }),
            className,
          ),
          className,
          // Compact sizes are for pointers: on phones every button is at least 44px.
          !className?.includes("max-sm:min-h-") && "max-sm:min-h-11",
          (size === "icon" || size === "icon-sm") &&
            !className?.includes("max-sm:min-w-") &&
            "max-sm:min-w-11",
        )}
        ref={ref}
        type={resolvedType}
        disabled={isDisabled}
        aria-busy={ariaBusy}
        data-size={dataSize}
        {...props}
      >
        {content}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
