"use client";

import { FOOTER_COLUMNS } from "@/src/data/cakraweb";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { CakraLogo } from "./CakraLogo";

interface PreFooterAndFooterProps {
  onOpenConsultation: (context?: { source?: string }) => void;
}

export function PreFooterAndFooter({
  onOpenConsultation,
}: PreFooterAndFooterProps) {
  const prefersReduced = useReducedMotion();

  return (
    <>
      {/* Clean Pre-Footer Maroon Banner */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl bg-gradient-to-br from-[#8B1E2B] via-[#741622] to-[#5A1019] p-8 text-white shadow-xl sm:p-12 lg:px-14 lg:py-14"
          >
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="text-sm font-semibold tracking-wide text-rose-200">
                  Konsultasi Proyek Tanpa Komitmen Awal
                </p>
                <h2 className="mt-2.5 font-heading text-2xl font-bold tracking-tight text-white sm:text-4xl">
                  Siap Meningkatkan Konversi dan Efisiensi Bisnis Lewat Website?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-rose-100 sm:text-base">
                  Diskusikan kebutuhan Anda bersama tim CakraWeb. Dapatkan
                  rekomendasi solusi dan penawaran terukur dalam 1x24 jam kerja.
                </p>
              </div>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  onOpenConsultation({ source: "Banner Pre-Footer" })
                }
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-semibold text-[#8B1E2B] shadow-md transition-colors hover:bg-[#FDF2F4]"
              >
                <span>Jadwalkan Konsultasi Gratis</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Multi-Column Corporate Footer */}
      <footer className="border-t border-[#E2E8F0] bg-[#F8FAFC] pt-14 pb-10">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 pb-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 font-heading text-lg font-bold tracking-tight text-[#0F172A]"
              >
                <CakraLogo className="h-8 w-8 shrink-0" />
                <span>CakraWeb</span>
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#475569]">
                Agensi pengembangan website bisnis, toko online, dan aplikasi web
                kustom untuk mendorong pertumbuhan usaha Indonesia.
              </p>

              <div className="mt-6 space-y-2.5 text-xs text-[#475569]">
                <div className="flex items-start gap-2">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8B1E2B]"
                    aria-hidden="true"
                  />
                  <span>
                    Menara Cakra Lt. 8, Jl. Jend. Sudirman Kav. 42, Jakarta
                    Selatan 12190
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#8B1E2B]"
                    aria-hidden="true"
                  />
                  <a
                    href="mailto:halo@cakraweb.id"
                    className="hover:text-[#8B1E2B]"
                  >
                    halo@cakraweb.id
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#8B1E2B]"
                    aria-hidden="true"
                  />
                  <span>+62 21 5098 4210 (Senin - Jumat, 09.00 - 18.00 WIB)</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.title}>
                  <h3 className="font-heading text-sm font-bold text-[#0F172A]">
                    {col.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="text-sm text-[#475569] transition-colors hover:text-[#8B1E2B]"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-3 border-t border-[#E2E8F0] pt-6 text-xs text-[#475569] sm:flex-row sm:items-center">
            <p>© 2026 PT Cakra Digital Nusantara (CakraWeb). Hak cipta dilindungi.</p>
            <div className="flex items-center gap-5">
              <Link href="/produk-digital" className="hover:text-[#8B1E2B]">
                Produk Digital
              </Link>
              <Link href="/#faq" className="hover:text-[#8B1E2B]">
                FAQ &amp; Garansi
              </Link>
              <button
                type="button"
                onClick={() => onOpenConsultation({ source: "Footer" })}
                className="cursor-pointer font-semibold text-[#8B1E2B] hover:underline"
              >
                Hubungi Tim Sales
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
