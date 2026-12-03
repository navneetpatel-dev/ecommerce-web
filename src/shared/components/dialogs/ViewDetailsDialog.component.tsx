"use client";

import { FileText } from "lucide-react";
import type { ReactNode } from "react";
import { AppDialog, type AppDialogProps } from "./AppDialog.component";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { viewDetailsStyles as styles } from "@/shared/styles/dialogs/viewDetails.styles";
import { cn } from "@/shared/utils/dom/cn";

type ViewDetailsDialogProps = Pick<
  AppDialogProps,
  | "open"
  | "onOpenChange"
  | "trigger"
  | "title"
  | "description"
  | "headerExtra"
  | "size"
  | "footer"
  | "hideFooter"
  | "contentClassName"
  | "bodyClassName"
  | "onKeyDown"
  | "onCloseAutoFocus"
  | "children"
> & {
  icon?: AppDialogProps["icon"];
  closeLabel?: string;
};

export function ViewDetailsDialog({
  icon = FileText,
  closeLabel = LABELS.done,
  footer,
  onOpenChange,
  size = "2xl",
  contentClassName,
  ...props
}: ViewDetailsDialogProps) {
  const handleClose = () => onOpenChange?.(false);
  const actions =
    footer ??
    (onOpenChange ? (
      <div className={styles.footer}>
        <Button type="button" variant="outline" onClick={handleClose}>
          {closeLabel}
        </Button>
      </div>
    ) : null);

  return (
    <AppDialog
      {...props}
      icon={icon}
      size={size}
      contentClassName={cn(styles.layout, contentClassName)}
      onOpenChange={onOpenChange}
      hideFooter={props.hideFooter ?? actions === null}
      footer={actions}
    />
  );
}

export function ViewDetailsSection({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      aria-label={title}
      data-dialog-section="surface"
      className={cn(styles.section, className)}
    >
      <h3 className={styles.heading}>{title}</h3>
      {children}
    </section>
  );
}

export function ViewDetailsFacts({
  facts,
  summary = false,
}: {
  facts: ReadonlyArray<{ label: string; value: ReactNode }>;
  summary?: boolean;
}) {
  return (
    <dl className={summary ? styles.summary : styles.facts}>
      {facts.map(({ label, value }) => (
        <div key={label} className={summary ? styles.summaryItem : styles.row}>
          <dt className={styles.label}>{label}</dt>
          <dd className={summary ? styles.summaryValue : styles.value}>
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
