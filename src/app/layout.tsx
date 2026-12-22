import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import ContactBar from "@/components/layout/ContactBar";
import { catalogue } from "@/data/products";
import { allServices } from "@/data/services";
import { SITE_URL } from "@/lib/site";

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Polyhouse Construction & Shade Net Supplier in Coimbatore | S & S AGENCIES",
  description: "S & S AGENCIES, Coimbatore, builds polyhouses, shade net houses and hydroponics, and supplies shade nets, mulch films, grow bags and greenhouse parts.",
  // Each page names its own address, without anything after the "?".
  alternates: { canonical: "./" },
};

const names = Object.fromEntries([
  ...catalogue.map((p) => [`/products/${p.slug}`, p.name]),
  ...allServices.map((s) => [`/services/${s.slug}`, s.name]),
]);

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
        <ContactBar names={names} />
      </body>
    </html>
  );
}
