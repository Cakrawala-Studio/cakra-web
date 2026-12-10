import { CustomPackPage } from "@/src/components/CustomPackPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rancang Paket Custom & Simulasi Biaya | CakraWeb",
  description:
    "Sesuaikan kebutuhan website atau aplikasi web perusahaan Anda dan dapatkan perkiraan biaya serta durasi pengerjaan secara langsung.",
};

export default function CustomPackRoute() {
  return <CustomPackPage />;
}
