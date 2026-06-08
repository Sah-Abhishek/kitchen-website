import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT", "WONK"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Myfamily Kitchen — Food made from the heart",
  description:
    "Freshly prepared home-style vegetarian food delivered across Delhi/NCR. Tiffin subscriptions, à la carte meals & catering from Myfamily Kitchen, Noida.",
  keywords: [
    "tiffin service Noida",
    "home-style food",
    "cloud kitchen",
    "Myfamily Kitchen",
    "vegetarian meal delivery",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
