import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { organizationSchema, siteUrl, websiteSchema } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "World of Gourmet | Feinkost online kaufen",
    template: "%s | World of Gourmet"
  },
  description:
    "Feinkost, Wurstwaren, Käse, Fertiggerichte und Vorratsprodukte für Brotzeit, Buffet, Gäste, Vereine und Gastronomie online entdecken.",
  applicationName: "World of Gourmet",
  authors: [{ name: "World of Gourmet" }],
  creator: "World of Gourmet",
  publisher: "World of Gourmet",
  icons: {
    icon: "/images/brand/logo%20worldofgourmet2.png",
    apple: "/images/brand/logo%20worldofgourmet2.png"
  },
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: "/",
    languages: {
      "de-DE": "/"
    }
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "/",
    siteName: "World of Gourmet",
    title: "World of Gourmet | Feinkost online kaufen",
    description:
      "Feinkost, Wurstwaren, Käse, Fertiggerichte und Vorratsprodukte für Alltag, Gäste, Vereine und Gastronomie.",
    images: [
      {
        url: "/images/hero/hero-bild-2.jpeg",
        width: 1200,
        height: 630,
        alt: "Auswahl von World of Gourmet"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "World of Gourmet | Feinkost online kaufen",
    description:
      "Feinkost, Wurstwaren, Käse, Fertiggerichte und Vorratsprodukte online entdecken.",
    images: ["/images/hero/hero-bild-2.jpeg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  }
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#242424"
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="de">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body>
        <a href="#content" className="skip-link">
          Zum Inhalt springen
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationSchema, websiteSchema])
          }}
        />
        <SiteHeader />
        <div id="content">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
