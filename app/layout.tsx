import type { Metadata } from "next";
import { Anton, Caveat, DM_Sans } from "next/font/google";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const caveat = Caveat({ variable: "--font-caveat", weight: "700", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "More Nutrition - Matcha meets Protein",
  description: "More Protein Iced Matcha Latte: matcha, protein and glucomannan in one jar.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${dmSans.variable} ${caveat.variable} antialiased`}
    >
      <body className="min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}
