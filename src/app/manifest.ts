import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Agape — Shared Humanity Across Every Faith",
    short_name: "Agape",
    description:
      "Bilingual (Myanmar & English) interfaith community for shared teachings, full scriptures, mindful practices, and respectful dialogue.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f4",
    theme_color: "#4f6f52",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/logo.png",
        sizes: "256x256",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo.png",
        sizes: "256x256",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
