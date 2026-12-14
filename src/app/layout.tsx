import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { QuickToolsPopup } from "@/components/QuickToolsPopup";

export const viewport: Viewport = {
  themeColor: "#4f6f52",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://humanized-project.vercel.app"),
  title: {
    default: "Agape — Shared Humanity Across Every Faith",
    template: "%s | Agape",
  },
  description:
    "A global interfaith community highlighting compassion, peace, and shared human virtues across all faiths in Myanmar and English.",
  keywords: [
    "Agape",
    "Interfaith",
    "Compassion",
    "Peace",
    "Myanmar",
    "Burmese",
    "World Religions",
    "Mutual Respect",
  ],
  openGraph: {
    title: "Agape — Shared Humanity Across Every Faith",
    description:
      "We do not need identical beliefs to live together in harmony. Mutual respect across diverse faiths is the true foundation of lasting peace.",
    type: "website",
    locale: "my_MM",
    alternateLocale: ["en_US"],
    siteName: "Agape",
    images: [
      {
        url: "/logo.png",
        width: 256,
        height: 256,
        alt: "Agape Logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Agape — Shared Humanity Across Every Faith",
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
        <ThemeProvider>
          <LanguageProvider>
            <AuthProvider>
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
              <QuickToolsPopup />
              <BackToTop />
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
