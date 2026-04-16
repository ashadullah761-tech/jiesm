import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "JIESM - Jodhpur Institute of Export and Shipping Management",
  description: "Master Global Trade with JIESM. Expert Courses in Export, Import & Shipping Management in Jodhpur, Rajasthan. Owned by Rais Ahmed.",
  keywords: ["export import course jodhpur", "shipping management india", "JIESM", "Rais Ahmed", "logistics training", "global trade education"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} antialiased font-sans`}>
        {children}
      </body>
    </html>
  );
}
