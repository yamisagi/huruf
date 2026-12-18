import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { arabicFont, displayFont, sansFont } from "@/src/lib/fonts";
import { siteMetadata } from "@/src/lib/metadata";
import "./globals.css";

export const metadata = siteMetadata;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="tr"
      className={`dark ${displayFont.variable} ${sansFont.variable} ${arabicFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-[#D4AF37]/30 selection:text-[#F3D98B]">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
