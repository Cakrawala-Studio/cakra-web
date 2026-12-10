"use client";

import { CLIENT_TESTIMONIALS } from "@/src/data/cakraweb";
import { motion, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";

export function TestimonialsMarqueeSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="testimoni"
      className="bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-xl"
        >
          <p className="text-sm font-medium tracking-[0.03em] text-[#8B1E2B]">
            ulasan klien
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Apa Kata Mereka?
          </h2>
          <p className="mt-2.5 text-base text-[#475569]">
            Pengalaman pemilik usaha dan manajer setelah meluncurkan website
            bersama CakraWeb.
          </p>
        </motion.div>
      </div>

      {/* Full-Width Horizontal Marquee (Pauses naturally on hover) */}
      <div className="marquee-wrapper relative mt-10 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div
          className="marquee-track items-stretch gap-5"
          data-running={!prefersReduced ? "true" : "false"}
        >
          {[...CLIENT_TESTIMONIALS, ...CLIENT_TESTIMONIALS].map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              aria-hidden={idx >= CLIENT_TESTIMONIALS.length}
              className="flex w-[330px] shrink-0 flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:w-[375px]"
            >
              <div>
                <div
                  className="flex items-center gap-1"
                  aria-label="Rating 5 dari 5 bintang"
                >
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star
                      key={star}
                      className="h-4 w-4 fill-[#D97706] text-[#D97706]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-[#475569]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-heading text-xs font-bold text-white ${
                    item.avatarTone === "maroon"
                      ? "bg-[#8B1E2B]"
                      : "bg-[#0F172A]"
                  }`}
                >
                  {item.initials}
                </div>
                <div>
                  <div className="font-heading text-sm font-bold text-[#0F172A]">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#475569]">
                    {item.roleCompany}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
