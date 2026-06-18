import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TechWira — AI Retail Intelligence for E-Commerce",
  description:
    "TechWira helps Malaysian e-commerce retailers make smarter decisions through predictive AI and plain-English insights. No data team required.",
  openGraph: {
    title: "TechWira — AI Retail Intelligence",
    description:
      "Predictive AI and plain-English insights for Shopify, WooCommerce, Shopee, and Lazada retailers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
