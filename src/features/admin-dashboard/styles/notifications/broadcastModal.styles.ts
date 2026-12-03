export const broadcastModalStyles = {
  modes: "grid grid-cols-2 gap-1 rounded-xl bg-paper p-1 sm:grid-cols-4",
  section: "min-w-0 space-y-3 border-t border-line/60 pt-4",
  formSection: "min-w-0 space-y-4 border-t border-line/60 pt-4",
  audiencePane: "flex h-full min-h-[20rem] min-w-0 flex-col",
  previewPane: "flex h-full min-h-[26rem] min-w-0 flex-col lg:min-h-0",
  previewToolbar:
    "flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-line/60 pb-3",
  audienceToolbar: "shrink-0 space-y-3 border-b border-line/60 pb-3",
  audienceStat: "min-w-0 border-b border-line/50 py-2",
  retryStat: "min-w-0 border-b border-line/50 py-2.5",
  retryList: "max-h-56 divide-y divide-line/50 overflow-y-auto",
} as const;
