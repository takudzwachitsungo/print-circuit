import type { MetadataRoute } from "next";
import { SITE } from "./site";

export const PWA_THEME_COLOR = "#F7F5F0";
export const PWA_BACKGROUND_COLOR = "#F7F5F0";
export const PWA_ACCENT_COLOR = "#EC008C";

export const PWA_MANIFEST: MetadataRoute.Manifest = {
  id: "/",
  name: SITE.name,
  short_name: SITE.name,
  description:
    "Harare-based printing, branding, signage and design for businesses across Zimbabwe.",
  start_url: "/",
  scope: "/",
  display: "standalone",
  orientation: "portrait",
  background_color: PWA_BACKGROUND_COLOR,
  theme_color: PWA_THEME_COLOR,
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
};
