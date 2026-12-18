import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { Toaster } from "sonner";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const displayFont = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "WONK"],
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "BorrowBazar — Rent what you need. Earn from what you own.",
    template: "%s · BorrowBazar",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "BorrowBazar",
    "rental marketplace Pakistan",
    "rent items Islamabad",
    "rent items Rawalpindi",
    "peer to peer rental",
    "rent instead of buying",
  ],
  authors: [{ name: "BorrowBazar Capstone Team" }],
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "BorrowBazar — Rent what you need. Earn from what you own.",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "BorrowBazar — Rent what you need. Earn from what you own.",
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1F3D2F",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-forest text-cream antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[10px] focus:bg-forest focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-cream focus:shadow-lg"
        >
          Skip to content
        </a>
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#1F3D2F",
              color: "#F6F1E7",
              border: "1px solid rgba(246,241,231,0.15)",
              borderRadius: "12px",
              fontFamily: "var(--font-manrope)",
            },
          }}
        />
      </body>
    </html>
  );
}
