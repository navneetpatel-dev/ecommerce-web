import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { QueryErrorAlert } from "@/shared/components/notices/QueryErrorAlert.component";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";

interface AdminSectionCardProps {
  id: string;
  title: string;
  icon?: LucideIcon;
  hint?: string;
  /** Filters for the content, on the right of the hint. */
  toolbar?: ReactNode;
  /** Optional action buttons aligned to the right of the section heading. */
  actions?: ReactNode;
  /** A failed load: shown instead of the content, with a retry. */
  error?: unknown;
  errorFallback: string;
  onRetry?: () => void;
  children: ReactNode;
}

/** The titled card every admin detail tab is built from, with one place for a failed load. */
export function AdminSectionCard({
  id,
  title,
  icon: Icon,
  hint,
  toolbar,
  actions,
  error,
  errorFallback,
  onRetry,
  children,
}: AdminSectionCardProps) {
  const headingId = `${id}-heading`;
  return (
    <section className={panel.section} aria-labelledby={headingId}>
      <div className={panel.headerRow}>
        <div className={panel.titleRow}>
          {Icon ? <Icon className={panel.titleIcon} aria-hidden /> : null}
          <h2 id={headingId} className={panel.title}>
            {title}
          </h2>
        </div>
        {actions ? <div className={panel.inlineActions}>{actions}</div> : null}
      </div>
      {toolbar ? (
        <div className={panel.toolbarRow}>
          <p className={panel.hint}>{hint}</p>
          {toolbar}
        </div>
      ) : hint ? (
        <p className={panel.hint}>{hint}</p>
      ) : null}
      {error ? (
        <QueryErrorAlert
          error={error}
          fallback={errorFallback}
          onRetry={onRetry}
        />
      ) : (
        children
      )}
    </section>
  );
}
