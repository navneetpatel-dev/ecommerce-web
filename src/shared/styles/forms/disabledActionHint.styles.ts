export const disabledActionHintStyles = {
  blockSpan: "block w-full",
  responsiveWidth: "sm:w-auto",
  triggerInline: "inline-flex max-w-full",
  cursorNotAllowed: "cursor-not-allowed [&_:disabled]:pointer-events-none",
  tooltipContent: "[--tooltip-max-width:260px] text-center leading-snug",
} as const;
