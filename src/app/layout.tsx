import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://humanized-project.vercel.app"),
  title: {
    default: "Humanized — Shared Humanity Across Every Faith",
    template: "%s | Humanized",
  },
  description:
    "A global interfaith community highlighting compassion, peace, and shared human virtues across all faiths in Myanmar and English.",
  keywords: [
    "Humanized",
    "Interfaith",
    "Compassion",
    "Peace",
    "Myanmar",
    "Burmese",
    "World Religions",
    "Mutual Respect",
  ],
  openGraph: {
    title: "Humanized — Shared Humanity Across Every Faith",
    description:
      "We do not need identical beliefs to live together in harmony. Mutual respect across diverse faiths is the true foundation of lasting peace.",
    type: "website",
    locale: "my_MM",
    alternateLocale: ["en_US"],
    siteName: "Humanized",
    images: [
      {
        url: "/logo.png",
        width: 256,
        height: 256,
        alt: "Humanized Logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Humanized — Shared Humanity Across Every Faith",
    description:
      "Highlighting shared compassion, peace, and ethical wisdom across all faiths in Myanmar and English.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="my">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400..700;1,400..700&family=Noto+Sans+Myanmar:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
