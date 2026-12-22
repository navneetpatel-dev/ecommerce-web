import bundleAnalyzer from "@next/bundle-analyzer";
import { remoteImagePatterns } from "./src/shared/config/imageHosts.mjs";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:9000";

const isDev = process.env.NODE_ENV === "development";
const configuredApiOrigin = new URL(apiUrl).origin;

/**
 * Pragmatic CSP: keeps Next's inline runtime (theme bootstrap, hydration
 * payloads) working via 'unsafe-inline' while pinning script/frame/object
 * sources. jsdelivr serves the ffmpeg WASM the vendor media compressor fetches
 * at runtime (worker-src blob: covers its blob workers), and
 * 'wasm-unsafe-eval' is required for WebAssembly compilation in
 * Chrome-family browsers. Razorpay Checkout loads checkout.js and opens its
 * payment iframe from the hosts below. Add any new third-party origin here
 * explicitly.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://cdn.jsdelivr.net https://checkout.razorpay.com https://cdn.razorpay.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "media-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `connect-src 'self' https: wss: ${configuredApiOrigin}${isDev ? " ws:" : ""}`,
  "frame-src https://api.razorpay.com https://checkout.razorpay.com",
  "worker-src 'self' blob:",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

/** Image-optimizer allowlist, shared with the components that draw pictures. */
const remotePatterns = remoteImagePatterns(apiUrl);

/** @type {import('next').NextConfig} */
const nextConfig = {
  // The Docker image runs the minimal standalone server (`node server.js`).
  // Opt-in so `npm run build && npm start` keeps working outside Docker.
  ...(process.env.NEXT_OUTPUT_STANDALONE === "true"
    ? { output: "standalone" }
    : {}),
  // Limit duplication across storefront, vendor and admin routes. Smaller
  // thresholds also increase the number of requests on a cold navigation.
  experimental: { turbopackChunking: { minChunkSize: 32000 } },
  turbopack: {
    ignoreIssue: [
      // @ffmpeg/ffmpeg's `load()` only builds a worker from a caller-supplied
      // `classWorkerURL` when one is passed; the video compressor never passes
      // it, so the bundled `./worker.js` branch is the one that runs. Turbopack
      // (16.4+) cannot resolve that unused dynamic URL and fails the build.
      { path: "**/@ffmpeg/ffmpeg/dist/esm/classes.js" },
    ],
  },
  async redirects() {
    return [
      {
        source: "/categories/:path+",
        destination: "/category/:path+",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${apiUrl}/api/:path*`,
      },
      {
        // The browser path avoids Next's trailing-slash redirect; Engine.IO
        // accepts the original trailing-slash path on the backend.
        source: "/socket.io",
        destination: `${apiUrl}/socket.io/`,
      },
    ];
  },
  images: {
    remotePatterns,
    // 75 is the default; the product gallery stage asks for 90, its lightbox for 92.
    qualities: [75, 90, 92],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Browsers ignore this over plain HTTP, so it is inert locally and
          // only binds once the app is served over TLS. `preload` and
          // `includeSubDomains` are deliberately omitted: the latter would
          // force HTTPS on every sibling subdomain (image hosts, API) and the
          // deployment does not guarantee they all terminate TLS yet.
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000",
          },
          // Geolocation: address capture. Everything else stays switched off.
          {
            key: "Permissions-Policy",
            value:
              "camera=(), geolocation=(self), microphone=(), payment=(self)",
          },
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
        ],
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
