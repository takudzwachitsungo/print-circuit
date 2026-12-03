import type { Metadata, Viewport } from "next";
import { display, body } from "./fonts";
import { SITE } from "@/lib/site";
import { PWA_THEME_COLOR } from "@/lib/pwa";
import JsonLd from "@/components/seo/JsonLd";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import FloatingButtons from "@/components/ui/FloatingButtons";
import BasketProvider from "@/components/shop/BasketProvider";
import { PwaProvider } from "@/components/pwa/PwaProvider";
import InstallPromptBanner from "@/components/pwa/InstallPromptBanner";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: PWA_THEME_COLOR,
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: SITE.name,
  title: {
    default: "Print Circuit | Printing & Branding in Zimbabwe",
    template: "%s | Print Circuit",
  },
  description:
    "Print Circuit is a Harare-based printing, branding, signage and design company serving businesses across Zimbabwe.",
  appleWebApp: {
    capable: true,
    title: SITE.name,
    statusBarStyle: "default",
  },
  other: {
    "apple-mobile-web-app-capable": "yes",
  },
  openGraph: {
    title: "Print Circuit",
    siteName: "Print Circuit",
    url: SITE.url,
    type: "website",
    locale: "en_ZW",
  },
  twitter: {
    card: "summary_large_image",
    title: "Print Circuit",
    description:
      "Harare-based printing, branding, signage and design for businesses across Zimbabwe.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-base text-primary font-body antialiased">
        <JsonLd />
        <PwaProvider>
          <BasketProvider>
            <SmoothScroll>
              <Navbar />
              {children}
              <Footer />
            </SmoothScroll>
            <InstallPromptBanner />
            <FloatingButtons />
          </BasketProvider>
        </PwaProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
