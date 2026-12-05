import type { ReactNode } from "react";
import { cn } from "@/shared/utils/dom/cn";
import { formSectionStyles } from "../../styles/forms/forms.styles";

interface FormSectionProps {
  title: string;
  hint?: string;
  children: ReactNode;
  /** Grid columns from `sm` breakpoint. Defaults to 2. Pass 1 for stacked, 3 for wide settings pages. */
  columns?: 1 | 2 | 3;
  /** "plain" omits the outer card border/fill for sections already inside a Card. */
  variant?: "card" | "plain";
  className?: string;
  contentClassName?: string;
}

/**
 * Bordered settings-style section with optional hint and responsive field grid.
 */
export function FormSection({
  title,
  hint,
  children,
  columns = 2,
  variant = "card",
  className,
  contentClassName,
}: FormSectionProps) {
  const isPlain = variant === "plain";
  return (
    <section
      data-form-section
      className={cn(
        isPlain ? formSectionStyles.plainSection : formSectionStyles.section,
        className,
      )}
    >
      <header
        className={
          isPlain ? formSectionStyles.plainHeader : formSectionStyles.header
        }
      >
        <h3 className={formSectionStyles.title}>{title}</h3>
        {hint ? <p className={formSectionStyles.hint}>{hint}</p> : null}
      </header>
      <div
        className={cn(
          isPlain ? formSectionStyles.plainContent : formSectionStyles.content,
          columns === 3 && formSectionStyles.col3,
          columns === 2 && formSectionStyles.col2,
          columns === 1 && formSectionStyles.col1,
          contentClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
