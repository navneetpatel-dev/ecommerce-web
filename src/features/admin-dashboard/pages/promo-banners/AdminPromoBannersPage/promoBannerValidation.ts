export const PROMO_BANNER_TITLE_MAX_LENGTH = 200;
export const PROMO_BANNER_LINK_URL_MAX_LENGTH = 255;

/**
 * Validates a URL banner's `linkUrl` (matching backend `CreatePromoBannerSchema`):
 * allows `http://`, `https://`, or a safe relative path starting with `/` (not `//`),
 * up to 255 characters. Returns an error message or `null` if valid.
 */
export function getBannerLinkUrlError(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "Enter a link URL to continue.";
  if (trimmed.length > PROMO_BANNER_LINK_URL_MAX_LENGTH) {
    return `Link URL must be at most ${PROMO_BANNER_LINK_URL_MAX_LENGTH} characters.`;
  }
  if (/[\s\u0000-\u001f]/.test(trimmed)) {
    return "Link URL cannot contain spaces.";
  }
  if (trimmed.startsWith("/")) {
    return trimmed.startsWith("//")
      ? "Enter a valid URL (https://...) or a relative path starting with /."
      : null;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return null;
    }
  } catch {
    // fall through to error message
  }
  return "Enter a valid URL (https://...) or a relative path starting with /.";
}

export function isValidBannerLinkUrl(value: string): boolean {
  return getBannerLinkUrlError(value) === null;
}
