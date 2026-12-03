import type { MetadataRoute } from "next";
import { PWA_MANIFEST } from "@/lib/pwa";

export default function manifest(): MetadataRoute.Manifest {
  return PWA_MANIFEST;
}
