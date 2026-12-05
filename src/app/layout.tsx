import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Analytics } from "@/components/layout/Analytics";
import { ThemeProvider, themeScript } from "@/components/layout/ThemeProvider";
import { robotsMeta, seo, siteUrl } from "@/config/seo";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seo.defaultTitle, template: seo.titleTemplate },
  description: seo.description,
  applicationName: seo.name,
  keywords: [...seo.keywords],
  authors: [{ name: seo.name, url: siteUrl }],
  creator: seo.name,
  publisher: seo.name,
  category: "architecture",
  alternates: { canonical: "/" },
  robots: robotsMeta,
  formatDetection: { telephone: true, email: true, address: true },
  verification: { google: seo.verification.google, other: seo.verification.bing ? { "msvalidate.01": seo.verification.bing } : undefined },
  openGraph: {
    type: "website",
    url: "/",
    siteName: seo.name,
    locale: seo.locale,
    title: seo.defaultTitle,
    description: seo.description,
    images: [{ url: seo.ogImage.url, width: seo.ogImage.width, height: seo.ogImage.height, alt: seo.ogImage.alt }],
  },
  twitter: { card: "summary_large_image", title: seo.defaultTitle, description: seo.description, images: [seo.ogImage.url] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F2EB" },
    { media: "(prefers-color-scheme: dark)", color: "#1b2233" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${sans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
