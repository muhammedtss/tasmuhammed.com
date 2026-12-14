import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Muhammed Taş · Roy Labs",
    short_name: "Muhammed Taş",
    description: "Yazılım geliştirici ve Roy Labs kurucusu Muhammed Taş'ın kişisel sitesi.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    lang: "tr",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcuts: [
      { name: "Atölye", url: "/lab" },
      { name: "Yazılar", url: "/blog" },
    ],
  };
}
