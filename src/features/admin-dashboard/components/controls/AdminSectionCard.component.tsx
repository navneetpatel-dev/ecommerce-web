import type { ReactNode } from "react";
import { QueryErrorAlert } from "@/shared/components/notices/QueryErrorAlert.component";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";

interface AdminSectionCardProps {
  id: string;
  title: string;
  hint?: string;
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
  hint,
  error,
  errorFallback,
  onRetry,
  children,
}: AdminSectionCardProps) {
  const headingId = `${id}-heading`;
  return (
    <section className={panel.section} aria-labelledby={headingId}>
      <h2 id={headingId} className={panel.title}>
        {title}
      </h2>
      {hint ? <p className={panel.hint}>{hint}</p> : null}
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
