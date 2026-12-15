/**
 * App/environment configuration (Rule 8/18/21): the single place that reads
 * public env vars for runtime behavior. Components and features import these
 * named values instead of touching `process.env` directly.
 *
 * Only non-secret, public values may live here — secrets never enter the
 * client bundle via NEXT_PUBLIC_*.
 */

/** Public site origin (used for SEO metadata, sitemap, robots). */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");

/**
 * Backend origin for server-side fetches (SEO lookups, Proxy). Same default as the
 * `/api` rewrite in next.config.mjs. Server code must not go through SITE_URL:
 * when that was unset every category page resolved to "not found" (B-20).
 */
export const SERVER_API_ORIGIN = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:9000"
).replace(/\/$/, "");

/**
 * Base URL prepended to API paths by the browser API client. When empty the
 * browser calls same-origin `/api/*`, which Next rewrites to the backend.
 */
export const CLIENT_API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

/** Generate report files directly in local development, where S3 is optional. */
export const USE_DIRECT_REPORT_EXPORTS = process.env.NODE_ENV === "development";

/** Use the API origin when configured and the same-origin socket rewrite otherwise. */
export const SOCKET_BASE_URL = CLIENT_API_BASE_URL || undefined;

/** Builds the redirect entry point for an OAuth provider flow. */
export function oauthEntryPoint(
  provider: string,
  redirect?: string | null,
): string {
  const base = `${CLIENT_API_BASE_URL}/api/auth/${provider}`;
  if (!redirect?.startsWith("/")) return base;
  return `${base}?redirect=${encodeURIComponent(redirect)}`;
}
