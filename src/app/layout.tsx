import type { Metadata } from "next";
import { Inter, Archivo } from "next/font/google";
import { DemoStrip } from "@/components/layout/DemoStrip";
import { GeoInit } from "@/components/layout/GeoInit";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SAFE TRADING — Cars, parts and cosmetics from Korea",
  description: "Demo marketplace. Sample data only, no real orders or payments.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${archivo.variable} h-full`}>
      <body className="min-h-dvh flex flex-col bg-page text-ink antialiased">
        <DemoStrip />
        <GeoInit />
        {children}
      </body>
    </html>
  );
}
