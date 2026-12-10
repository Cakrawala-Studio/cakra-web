import { DigitalProductsPage } from "@/src/components/DigitalProductsPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Produk Digital Siap Pakai | CakraWeb",
  description:
    "Template website, sistem kasir web, starter kit toko online QRIS, dan UI kit siap pakai untuk bisnis Indonesia.",
};

export default function ProdukDigitalRoute() {
  return <DigitalProductsPage />;
}
