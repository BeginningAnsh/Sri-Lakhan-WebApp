import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Sri Lakhan Jewellers",
    template: "%s | Sri Lakhan Jewellers",
  },
  description:
    "Premium gold, diamond, bridal and silver jewellery showroom in Jamshedpur.",
  keywords: [
    "Sri Lakhan Jewellers",
    "Jewellery Shop Jamshedpur",
    "Gold Jewellery",
    "Diamond Jewellery",
    "Bridal Collection",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
