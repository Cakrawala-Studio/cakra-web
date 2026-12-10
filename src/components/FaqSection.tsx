"use client";

import { FAQ_ITEMS } from "@/src/data/cakraweb";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { useState } from "react";

interface FaqSectionProps {
  onOpenConsultation: (context?: { source?: string }) => void;
}

export function FaqSection({ onOpenConsultation }: FaqSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const prefersReduced = useReducedMotion();

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div>
          <p className="text-sm font-medium tracking-[0.03em] text-[#8B1E2B]">
            pertanyaan umum
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Hal yang Sering Ditanyakan
          </h2>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
            <p className="text-base text-[#475569]">
              Jawaban ringkas seputar durasi kerja, hak milik, dan pembayaran.
            </p>
            <button
              type="button"
              onClick={() => onOpenConsultation({ source: "FAQ Section" })}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#8B1E2B] hover:underline"
            >
              <span>Tanya tim kami</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-8 space-y-3">
          {FAQ_ITEMS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border bg-white transition-colors ${
                  isOpen
                    ? "border-[#8B1E2B]/40 shadow-xs"
                    : "border-[#E2E8F0]"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaq(faq.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-heading text-sm font-bold text-[#0F172A] sm:px-6 sm:text-base"
                  >
                    <span>{faq.question}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                        isOpen
                          ? "border-[#F5D0D5] bg-[#FDF2F4] text-[#8B1E2B]"
                          : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]"
                      }`}
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </motion.span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={
                        prefersReduced
                          ? { opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={
                        prefersReduced
                          ? { opacity: 1 }
                          : { height: "auto", opacity: 1 }
                      }
                      exit={
                        prefersReduced
                          ? undefined
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#E2E8F0]/70 px-5 pt-3 pb-5 text-sm leading-relaxed text-[#475569] sm:px-6">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
