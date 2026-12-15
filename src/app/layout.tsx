import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces, IBM_Plex_Mono, Manrope } from "next/font/google";
import { SITE } from "@/shared/seo/constants";
import { generateRootMetadata, ROOT_VIEWPORT } from "@/shared/seo/rootMetadata";
import "@/shared/styles/globals.css";
import { THEME_BOOTSTRAP_SCRIPT } from "@/shared/config/themePresets/themeFirstPaint";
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
      <head>
        <script
          id="theme-bootstrap"
          dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }}
        />
      </head>
      <body className={rootLayoutStyles.body}>
        <SkipToContentLink />
        <RouteAnnouncer />
        <Providers>{children}</Providers>
        <WebVitalsReporter />
      </body>
    </html>
  );
}
