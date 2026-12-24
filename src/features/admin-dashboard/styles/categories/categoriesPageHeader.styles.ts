import { workspacePageStyles } from "@/shared/styles/layout/workspacePage.styles";

export const categoriesPageHeaderStyles = {
  root: workspacePageStyles.headerRowInline,
  headingWrapper: "min-w-0 space-y-1",
  title:
    "font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl",
  hint: "max-w-xl text-[0.875rem] text-ink-muted",
  buttonGroup: "sm:shrink-0",
  dialogContent: "max-w-2xl",
  form: "space-y-1",
} as const;
