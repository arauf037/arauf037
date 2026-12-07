import type { MetadataRoute } from "next";
// Deliberately generic: no names, no personal details (this file is public so the app can be installed).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Our Little World",
    short_name: "Our World",
    description: "A private little gift.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#FAF7F2",
    theme_color: "#FAF7F2",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
