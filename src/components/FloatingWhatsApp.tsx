"use client";

import { WHATSAPP_NUMBER } from "@/src/data/cakraweb";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import { useState } from "react";

const QUICK_TOPICS = [
  {
    label: "Konsultasi Website / Company Profile",
    text: "Halo tim CakraWeb, saya ingin berkonsultasi mengenai pembuatan website perusahaan.",
  },
  {
    label: "Tanya Paket Toko Online & Midtrans",
    text: "Halo tim CakraWeb, saya tertarik membuat toko online terintegrasi Midtrans/Xendit.",
  },
  {
    label: "Diskusi Aplikasi Web Custom / ERP",
    text: "Halo tim CakraWeb, kami membutuhkan aplikasi web custom untuk operasional bisnis.",
  },
];

export function FloatingWhatsApp() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const shouldShow = latest > 320;
    if (shouldShow !== visible) {
      setVisible(shouldShow);
      if (!shouldShow) setMenuOpen(false);
    }
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: 12, scale: 0.95 }}
          transition={{ duration: 0.22 }}
          className="fixed right-5 bottom-5 z-30 flex flex-col items-end gap-3 sm:right-7 sm:bottom-7"
        >
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="w-[min(88vw,320px)] rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                  <div>
                    <div className="font-heading text-sm font-bold text-[#0F172A]">
                      Chat Tim CakraWeb
                    </div>
                    <div className="text-xs text-emerald-700">
                      Respon cepat di jam kerja (09.00 - 18.00 WIB)
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Tutup menu WhatsApp"
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#475569] hover:bg-[#F8FAFC]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-3 space-y-2">
                  {QUICK_TOPICS.map((topic) => (
                    <a
                      key={topic.label}
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        topic.text
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#8B1E2B]/40 hover:bg-[#FDF2F4] hover:text-[#8B1E2B]"
                    >
                      <span>{topic.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Konsultasi langsung via WhatsApp"
            className="inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full border border-emerald-700/20 bg-emerald-600 px-5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Chat WhatsApp</span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
