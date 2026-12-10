import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces, IBM_Plex_Mono, Manrope } from "next/font/google";
import { SITE } from "@/shared/seo/constants";
import { STORAGE_KEYS } from "@/shared/constants/storage/storage";
import { generateRootMetadata, ROOT_VIEWPORT } from "@/shared/seo/rootMetadata";
import "@/shared/styles/globals.css";
import Script from "next/script";
import { Providers } from "./_providers/app-providers";
import { WebVitalsReporter } from "@/shared/components/system/WebVitalsReporter.component";
import { SkipToContentLink } from "@/shared/components/a11y/SkipToContentLink.component";
import { RouteAnnouncer } from "@/shared/components/a11y/RouteAnnouncer.component";
import { rootLayoutStyles } from "./_styles/root-layout.styles";

const dmSans = DM_Sans({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-dm-sans",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = ROOT_VIEWPORT;

export const metadata: Metadata = generateRootMetadata();

/**
 * Pre-hydration theme hint (Rule 29 hydration safety): applies the stored
 * color mode before first paint so the default-palette dark mode never
 * flashes. The stylesheet baseline matches `activeThemeConfig`, so no
 * script is needed for the default light mode or non-default palettes —
 * ThemePaletteProvider resolves those after mount.
 */
const THEME_BOOTSTRAP_SCRIPT = `
  (function() {
    try {
      var stored = localStorage.getItem('${STORAGE_KEYS.THEME_MODE}');
      var theme = stored === 'light' || stored === 'dark'
        ? stored
        : window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light';
      document.documentElement.setAttribute('data-theme', theme);
    } catch (e) {}
  })();
`;

const rootLocale = SITE.locale.split("_")[0];
const rootFontVariables = `${dmSans.variable} ${manrope.variable} ${fraunces.variable} ${ibmPlexMono.variable}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang={rootLocale}
      className={rootFontVariables}
      suppressHydrationWarning
    >
      <body className={rootLayoutStyles.body}>
        <Script
          id="theme-bootstrap"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }}
        />
        <SkipToContentLink />
        <RouteAnnouncer />
        <Providers>{children}</Providers>
        <WebVitalsReporter />
      </body>
    </html>
  );
}
