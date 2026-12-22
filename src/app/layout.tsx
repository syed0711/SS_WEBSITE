import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/site-url";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "S & S AGENCIES - Complete Protected-Cultivation Solutions",
    template: "%s | S & S AGENCIES",
  },
  description: "From Film to Field, Complete Protected-Cultivation Solutions. Experts in shade-nets, mulch films, greenhouse accessories, polyhouse construction, and more.",
  openGraph: { type: "website", siteName: "S & S AGENCIES", locale: "en_IN", images: ["/images/IMG-20210907-WA0025.jpg"] },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>
        {children}
        <Footer />
      </body>
    </html>
  );
}
