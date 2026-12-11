import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE } from "@/data/site.ts";
import { Header } from "@/components/Header.tsx";
import { Footer } from "@/components/Footer.tsx";
import { StickyOrderBar } from "@/components/StickyOrderBar.tsx";
import { JsonLd } from "@/components/JsonLd.tsx";
import { isProduction, restaurantSchema } from "@/lib/schema.ts";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  openGraph: {
    siteName: SITE.name,
    type: "website",
    locale: "en_US",
    images: [{ url: "/brand/logo.png", width: 1600, height: 1139, alt: SITE.name }],
  },
  robots: isProduction() ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: SITE.colors.blue };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* The current site's fonts: Baskervville for headings, Inter for text. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Baskervville:ital@0;1&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StickyOrderBar />
        <JsonLd data={restaurantSchema()} />
      </body>
    </html>
  );
}
