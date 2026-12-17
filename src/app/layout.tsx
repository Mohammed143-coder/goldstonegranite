import type { Metadata, Viewport } from "next";
import dynamic from "next/dynamic";
import { Poppins, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileActionBar, MobileActionBarSpacer } from "@/components/layout/mobile-action-bar";
import { QuoteProvider } from "@/components/shared/quote-modal";
import { ScrollProgress } from "@/components/shared/scroll-progress";
import { business, siteUrl } from "@/data/business";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

const Toaster = dynamic(() =>
  import("@/components/ui/toaster").then((m) => m.Toaster)
);
const WhatsAppWidget = dynamic(() =>
  import("@/components/shared/whatsapp-widget").then((m) => m.WhatsAppWidget)
);
// const CustomCursor = dynamic(() =>
//   import("@/components/shared/custom-cursor").then((m) => m.CustomCursor)
// );

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${business.legalName} — Granite & Natural Stone | Krishnagiri, Tamil Nadu`,
    template: `%s | ${business.legalName}`,
  },
  description: business.description,
  keywords: [
    "best granites in Krishnagiri",
    "Granite Tamil Nadu",
    "Top granite showroom in Krishnagiri",
    "Black Galaxy granite",
    "granite supplier in Krishnagiri",
    "granite Stones Krishnagiri",
    "Black Granite",
    "Granite slabs in Krishnagiri",
    "GoldStone Granite Supplier in Krishnagiri",
    "Granite Showroom in Krishnagiri",
    "Granite Manufacturers in Krishnagiri",
    "Granite Exporters in Krishnagiri"
  ],
  authors: [{ name: business.legalName }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/images/gold-stone-favicon_io/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/gold-stone-favicon_io/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/images/gold-stone-favicon_io/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: `${business.legalName} — Stone That Defines Space`,
    description: business.description,
    url: siteUrl,
    siteName: business.legalName,
    type: "website",
    locale: "en_IN",
    images: [{ url: "/images/hero/home-hero.jpg", width: 1536, height: 768 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${business.legalName} — Stone That Defines Space`,
    description: business.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fcfbf8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${poppins.variable} ${cormorant.variable} antialiased bg-background text-foreground flex min-h-screen flex-col`}
      >
        <QuoteProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(organizationJsonLd()),
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
          />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-charcoal focus:px-4 focus:py-2 focus:text-ivory"
          >
            Skip to content
          </a>
          <ScrollProgress />
          {/* <CustomCursor /> */}
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <MobileActionBarSpacer />
          <Footer />
          <MobileActionBar />
          <WhatsAppWidget />
        </QuoteProvider>
        <Toaster />
      </body>
    </html>
  );
}
