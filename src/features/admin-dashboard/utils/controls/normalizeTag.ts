export const MAX_TAGS = 10;
export const MAX_TAG_LENGTH = 30;
const TAG_PATTERN = /^[a-z0-9][a-z0-9-]{0,29}$/;

/** The same tidying the API does: trim, lower-case, spaces become hyphens. */
export function normalizeTag(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, "-");
}

export function isValidTag(tag: string): boolean {
  return TAG_PATTERN.test(tag);
}
