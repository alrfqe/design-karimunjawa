import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const calSans = localFont({
  src: [
    {
      path: "./fonts/CalSans-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-cal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Karimun Jawa — Wisata Pulau Tropis di Jawa Tengah",
  description:
    "Jelajahi Karimun Jawa dengan itinerary yang santai, island hopping, snorkeling, pantai pasir putih, dan paket wisata yang dirancang rapi.",
  openGraph: {
    title: "Karimun Jawa — Wisata Pulau Tropis di Jawa Tengah",
    description:
      "Paket wisata Karimun Jawa dengan island hopping, snorkeling, sunset beach, dan pengalaman liburan yang tertata.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${calSans.variable}`}>
      <body className="font-inter antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
