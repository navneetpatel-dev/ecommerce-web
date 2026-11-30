/**
 * The hosts pictures may be optimized from, in one place for `next.config.mjs` and the components.
 * The optimizer proxies any host listed here, so the list is deliberately closed (never `**`):
 * seed/demo media and the auth brand art live on Unsplash, production uploads on the backend's S3
 * public base, Google sign-in pictures on Google's account-photo host, and localhost serves local
 * development. Fronting S3 with a custom CDN domain? Add its hostname here.
 *
 * @typedef {{ protocol: "http" | "https", hostname: string }} RemotePattern
 */

function hostnameOf(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

/**
 * @param {string | undefined} apiUrl The backend's address, whose own host may serve pictures.
 * @returns {RemotePattern[]}
 */
export function remoteImagePatterns(apiUrl) {
  const apiHostname = apiUrl ? hostnameOf(apiUrl) : null;
  return [
    { protocol: "https", hostname: "images.unsplash.com" },
    { protocol: "https", hostname: "**.amazonaws.com" },
    { protocol: "https", hostname: "lh3.googleusercontent.com" },
    { protocol: "http", hostname: "localhost" },
    ...(apiHostname && apiHostname !== "localhost"
      ? [
          /** @type {RemotePattern} */ ({
            protocol: "https",
            hostname: apiHostname,
          }),
        ]
      : []),
  ];
}

/**
 * Whether `next/image` will accept this address: a local path, inline data, or a listed host.
 *
 * @param {string} src
 * @param {RemotePattern[]} patterns
 */
export function isAllowedImageSrc(src, patterns) {
  if (src.startsWith("/")) return !src.startsWith("//");
  if (/^(data|blob):/.test(src)) return true;
  let url;
  try {
    url = new URL(src);
  } catch {
    return false;
  }
  return patterns.some(
    ({ protocol, hostname }) =>
      url.protocol === `${protocol}:` &&
      (hostname.startsWith("**.")
        ? url.hostname.endsWith(hostname.slice(2))
        : url.hostname === hostname),
  );
}
