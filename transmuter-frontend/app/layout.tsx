import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import Script from "next/script";
import { BrandMotion } from "@/components/brand/brand-motion";
import { SiteFooter } from "@/components/brand/site-footer";
import { SiteHeader } from "@/components/brand/site-header";
import { JsonLdScript } from "@/components/seo/json-ld-script";
import { AppToaster } from "@/components/system/app-toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ardManifestPath } from "@/lib/seo/ard";
import { assetUrl, defaultOgImagePath, siteName, siteUrl, themeColor, twitterSite } from "@/lib/seo/constants";
import { siteAllowsIndexing } from "@/lib/seo/indexing";
import { siteGraph } from "@/lib/seo/json-ld";
import "./globals.css";

const googleTagId = "G-BMKMCMG0SL";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: true,
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  themeColor,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Transmuter: Value recovery infrastructure for tokens",
    template: "%s · Transmuter",
  },
  description:
    "Launch a Solana token with an isolated treasury, pools nobody can pull or drain, and end of life rules fixed before trading, so buyers can check the contract.",
  ...(siteAllowsIndexing() ? {} : { robots: { index: false, follow: false } }),
  icons: {
    icon: [{ url: "/icon", sizes: "32x32", type: "image/png" }, { url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName,
    images: [{ url: assetUrl(defaultOgImagePath), width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: twitterSite,
    images: [assetUrl(defaultOgImagePath)],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href={ardManifestPath} rel="ard" type="application/ard+json" />
      </head>
      <body className={`${inter.variable} ${manrope.variable}`}>
        <JsonLdScript data={siteGraph()} />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${googleTagId}`} strategy="lazyOnload" />
        <Script id="google-tag" strategy="lazyOnload">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${googleTagId}');`}
        </Script>
        <TooltipProvider>
          <BrandMotion />
          <AppToaster />
          <SiteHeader />
          {children}
          <SiteFooter />
        </TooltipProvider>
      </body>
    </html>
  );
}
