import type { MetadataRoute } from "next";
import { seo } from "@/config/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: seo.name,
    short_name: seo.name,
    description: seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f5f2eb",
    theme_color: "#1b2233",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
