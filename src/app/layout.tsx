// app/layout.tsx — ArofaHajj Sertifikasi (FINAL perfected)

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Marcellus } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

// Fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["100","200","300","400","500","600","700","800","900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const marcellus = Marcellus({
  variable: "--font-marcellus",
  weight: "400",
  subsets: ["latin"],
});

// ✅ Viewport (sesuai Next.js 14 App Router)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",          // penuh hingga area notch
  colorScheme: "light dark",      // dukung auto light/dark
  // kamu bisa pakai 1 warna yang sama di light/dark, atau beda:
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#b89b4f" },
    { media: "(prefers-color-scheme: dark)",  color: "#b89b4f" }
  ],
};

// ✅ Metadata (tanpa themeColor di sini)
export const metadata: Metadata = {
  metadataBase: new URL("https://sertifikasi.arofahajj.com"),
  title: "ArofaHajj Sertifikasi – Platform Sertifikasi Resmi",
  description:
    "Platform sertifikasi resmi ArofaHajj untuk penerbitan, verifikasi, dan validasi digital berstandar premium.",
  keywords: [
    "ArofaHajj","Sertifikasi","Verifikasi","Validasi","Haji","Umrah",
    "Next.js","Tailwind CSS","shadcn/ui"
  ],
  authors: [{ name: "ArofaHajj Team", url: "https://sertifikasi.arofahajj.com" }],
  applicationName: "ArofaHajj Sertifikasi",

  // Ikon (pastikan file2 ada di /public)
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/assets/logo/arofahajj-sertifikasi-gold.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },

  // Open Graph / Twitter
  openGraph: {
    title: "ArofaHajj Sertifikasi",
    description: "Sistem sertifikasi digital ArofaHajj: aman, cepat, dan terpercaya.",
    url: "https://sertifikasi.arofahajj.com",
    siteName: "ArofaHajj Sertifikasi",
    type: "website",
    images: [
      {
        url: "/assets/logo/arofahajj-sertifikasi-gold.png",
        width: 800,
        height: 420,
        alt: "ArofaHajj Sertifikasi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ArofaHajj Sertifikasi",
    description: "Sertifikasi digital ArofaHajj — aman, cepat, terpercaya.",
    images: ["/assets/logo/arofahajj-sertifikasi-gold.png"],
  },

  // PWA-ish (opsional tapi bagus)
  manifest: "/site.webmanifest", // pastikan file ini ada di /public
  appleWebApp: {
    capable: true,
    title: "ArofaHajj Sertifikasi",
    statusBarStyle: "black-translucent",
  },

  // SEO
  alternates: {
    canonical: "https://sertifikasi.arofahajj.com",
    languages: {
      "id-ID": "https://sertifikasi.arofahajj.com",
      "en-US": "https://sertifikasi.arofahajj.com/en",
    },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "technology",
  // generator: "Next.js 14 + ArofaHajj",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={[
          geistSans.variable,
          geistMono.variable,
          marcellus.variable,
          "antialiased bg-background text-foreground",
        ].join(" ")}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
