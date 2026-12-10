import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CakraWeb | Agensi Pengembangan Website & Aplikasi Web B2B Indonesia",
  description:
    "Partner digitalisasi bisnis Indonesia. Kami merancang website company profile, toko online terintegrasi QRIS, hingga aplikasi web kustom untuk UMKM sampai korporasi.",
  openGraph: {
    title: "CakraWeb | Bangun Website & Sistem Web untuk Mendorong Pertumbuhan Bisnis",
    description:
      "Solusi pengembangan website, e-commerce, dan aplikasi web B2B berkinerja tinggi untuk UMKM, startup, dan perusahaan enterprise di Indonesia.",
    locale: "id_ID",
    siteName: "CakraWeb",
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
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${dmSans.variable}`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,600,700&display=swap"
        />
      </head>
      <body className="bg-white text-[#0F172A] antialiased selection:bg-[#FDF2F4] selection:text-[#8B1E2B]">
        {children}
      </body>
    </html>
  );
}
