export const HEADER_ICON_BTN = "relative !overflow-visible [&_svg]:!size-5";

/** Phones lay out the icon and amount together. The desktop badge overhangs. */
export const HEADER_WALLET_BTN =
  "max-sm:w-auto max-sm:min-w-11 max-sm:px-0 sm:mr-4";

/**
 * Box geometry of the account menu trigger, shared with its skeleton so the two
 * occupy identical space and the navbar does not shift when the session
 * resolves. Colour/hover variants stay with each caller.
 */
export const ACCOUNT_TRIGGER_BOX = [
  "shrink-0 overflow-visible rounded-full border",
  "flex size-11 items-center justify-center p-0",
  "sm:size-auto sm:gap-0.5 sm:py-0.5 sm:pl-0.5 sm:pr-1.5",
  "max-sm:!h-11 max-sm:!min-h-11 max-sm:!max-h-11",
  "sm:!h-auto sm:!min-h-0 sm:!max-h-none sm:!w-auto",
].join(" ");

/** Standard ink tone for header icons on the solid chrome. */
export const HEADER_INK_TONE = "text-ink";
