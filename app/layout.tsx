import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";

const headingFont = Bricolage_Grotesque({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const bodyFont = Figtree({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cakrawala Studio — Website untuk Usaha Lokal",
  description:
    "Website sederhana dan menarik untuk kafe, toko, salon, bengkel, dan usaha lokal. Konsultasi gratis bersama Cakrawala Studio.",
  openGraph: {
    title: "Cakrawala Studio — Website untuk Usaha Lokal",
    description:
      "Bikin calon pelanggan lebih mudah menemukan usaha dan langsung menghubungimu.",
    locale: "id_ID",
    siteName: "Cakrawala Studio",
    type: "website",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
