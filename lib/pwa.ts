import type { MetadataRoute } from "next";
import { SITE } from "./site";

export const PWA_THEME_COLOR = "#F7F5F0";
export const PWA_BACKGROUND_COLOR = "#F7F5F0";
export const PWA_ACCENT_COLOR = "#EC008C";

export const ANDROID_PACKAGE_ID = "zw.co.printcircuit.twa";

export const PWA_MANIFEST: MetadataRoute.Manifest = {
  id: "/",
  name: SITE.name,
  short_name: SITE.name,
  description:
    "Harare-based printing, branding, signage and design for businesses across Zimbabwe.",
  dir: "ltr",
  lang: "en",
  start_url: "/",
  scope: "/",
  display: "standalone",
  orientation: "portrait",
  background_color: PWA_BACKGROUND_COLOR,
  theme_color: PWA_THEME_COLOR,
  prefer_related_applications: false,
  categories: ["business", "shopping", "design"],
  icons: [
    {
      src: "/icons/icon-192x192.png",
      sizes: "192x192",
      type: "image/png",
      purpose: "any",
    },
    {
      src: "/icons/icon-512x512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "any",
    },
    {
      src: "/icons/icon-maskable-192x192.png",
      sizes: "192x192",
      type: "image/png",
      purpose: "maskable",
    },
    {
      src: "/icons/icon-maskable-512x512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "maskable",
    },
  ],
  shortcuts: [
    {
      name: "Browse Shop",
      short_name: "Shop",
      description: "Browse printing, branding, signage and stationery products.",
      url: "/shop",
      icons: [{ src: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" }],
    },
    {
      name: "Request a Quote",
      short_name: "Quote",
      description: "Send your project details to Print Circuit.",
      url: "/contact",
      icons: [{ src: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" }],
    },
  ],
  screenshots: [
    {
      src: "/screenshots/mobile-home.jpg",
      sizes: "540x960",
      type: "image/jpeg",
      form_factor: "narrow",
      label: "Print Circuit mobile home and service catalogue",
    },
    {
      src: "/screenshots/desktop-home.jpg",
      sizes: "1280x800",
      type: "image/jpeg",
      form_factor: "wide",
      label: "Print Circuit desktop storefront",
    },
  ],
};
