import type { Metadata } from "next";
import { Barlow_Condensed } from "next/font/google";
import "./globals.css";

// Closest free match to the reference's Founders Grotesk Condensed.
const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "More Nutrition - Matcha meets Protein",
  description: "More Protein Iced Matcha Latte: matcha, protein and glucomannan in one jar.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${barlow.variable} antialiased`}>
      <body className="overflow-x-hidden">{children}</body>
    </html>
  );
}
