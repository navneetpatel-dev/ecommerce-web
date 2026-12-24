export const browserNotificationsSettingStyles = {
  section:
    "border border-line bg-surface px-5 py-4 shadow-elevation-1 rounded-lg",
  container:
    "flex items-center justify-between gap-4 max-sm:flex-col max-sm:items-stretch max-sm:gap-1",
  contentWrapper: "flex min-w-0 items-start gap-3",
  switch:
    "max-sm:relative max-sm:h-11 max-sm:border-0 max-sm:px-0.5 max-sm:before:pointer-events-none max-sm:before:absolute max-sm:before:inset-x-0 max-sm:before:h-6 max-sm:before:rounded-full max-sm:data-[state=checked]:bg-transparent max-sm:data-[state=unchecked]:bg-transparent max-sm:data-[state=checked]:before:bg-brand max-sm:data-[state=unchecked]:before:bg-line max-sm:[&>span]:relative",
  bellIcon: "mt-0.5 size-5 shrink-0 text-brand",
  title: "font-display text-h3 text-ink",
  description: "mt-0.5 text-body-sm text-ink-muted",
  unsupportedNotice: "mt-2 text-body-sm text-ink-muted",
  errorNotice: "mt-2 text-body-sm text-danger",
} as const;
