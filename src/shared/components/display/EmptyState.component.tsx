"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Button, type ButtonProps } from "@/shared/components/ui/button";
import { cn } from "@/shared/utils/dom/cn";
import { EmptyStateArt } from "./EmptyStateArt.component";
import { emptyStateStyles } from "../../styles/display/displayComponents.styles";

interface EmptyStateAction {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: ButtonProps["variant"];
}

interface EmptyStateProps {
  message: string;
  heading?: string;
  /** `h1` when this state is the whole page. */
  headingLevel?: "h1" | "h3";
  eyebrow?: string;
  icon?: LucideIcon;
  iconClassName?: string;
  actionLabel?: string;
  actionTo?: string;
  onAction?: () => void;
  /** Optional second CTA (e.g. browse parent + full catalog). */
  secondaryAction?: EmptyStateAction;
  className?: string;
  maxWidth?: string;
}

export function EmptyState({
  message,
  heading,
  headingLevel: Heading = "h3",
  eyebrow,
  icon: Icon,
  iconClassName,
  actionLabel,
  actionTo,
  onAction,
  secondaryAction,
  className,
  maxWidth = emptyStateStyles.defaultMaxWidth,
}: EmptyStateProps) {
  const hasPrimary = Boolean(actionLabel && (actionTo || onAction));
  const hasSecondary = Boolean(
    secondaryAction?.label && (secondaryAction.href || secondaryAction.onClick),
  );

  return (
    <div className={cn(emptyStateStyles.container, maxWidth, className)}>
      {Icon ? (
        <EmptyStateArt icon={Icon} iconClassName={iconClassName} />
      ) : null}

      {eyebrow ? <p className={emptyStateStyles.eyebrow}>{eyebrow}</p> : null}

      {heading ? (
        <Heading className={emptyStateStyles.heading}>{heading}</Heading>
      ) : null}

      <p
        className={cn(
          emptyStateStyles.message,
          heading ? emptyStateStyles.messageWithHeading : undefined,
        )}
      >
        {message}
      </p>

      {hasPrimary || hasSecondary ? (
        <div className={emptyStateStyles.actions}>
          {hasPrimary ? (
            <Button
              variant="default"
              className={emptyStateStyles.button}
              asChild={Boolean(actionTo)}
              onClick={onAction}
            >
              {actionTo ? (
                <Link href={actionTo}>{actionLabel}</Link>
              ) : (
                actionLabel
              )}
            </Button>
          ) : null}
          {hasSecondary ? (
            <Button
              variant={secondaryAction!.variant ?? "secondary"}
              className={emptyStateStyles.button}
              asChild={Boolean(secondaryAction!.href)}
              onClick={secondaryAction!.onClick}
            >
              {secondaryAction!.href ? (
                <Link href={secondaryAction!.href}>
                  {secondaryAction!.label}
                </Link>
              ) : (
                secondaryAction!.label
              )}
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
