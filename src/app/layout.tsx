import type { Metadata, Viewport } from "next";
import { Manrope, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileActionBar, MobileActionBarSpacer } from "@/components/layout/mobile-action-bar";
import { WhatsAppWidget } from "@/components/shared/whatsapp-widget";
import { QuoteProvider } from "@/components/shared/quote-modal";
import { CustomCursor } from "@/components/shared/custom-cursor";
import { ScrollProgress } from "@/components/shared/scroll-progress";
import { business, siteUrl } from "@/data/business";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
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
    "granite Krishnagiri",
    "natural stone Tamil Nadu",
    "granite showroom",
    "Black Galaxy granite",
    "granite supplier",
    "Goldstone Granites",
  ],
  authors: [{ name: business.legalName }],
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
        className={`${manrope.variable} ${cormorant.variable} antialiased bg-background text-foreground flex min-h-screen flex-col`}
      >
        <QuoteProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-charcoal focus:px-4 focus:py-2 focus:text-ivory"
          >
            Skip to content
          </a>
          <ScrollProgress />
          <CustomCursor />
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
