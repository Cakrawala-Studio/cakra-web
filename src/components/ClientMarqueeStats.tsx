"use client";

import { CLIENT_LOGOS } from "@/src/data/cakraweb";
import { useReducedMotion } from "framer-motion";

export function ClientMarqueeStats() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <p className="text-center text-sm font-medium text-[#475569]">
          Dipercaya oleh tim bisnis, merek ritel, dan perusahaan di berbagai sektor Indonesia
        </p>

        {/* Seamless Infinite Horizontal Logo Marquee (Pauses naturally on hover) */}
        <div className="marquee-wrapper relative mt-6 overflow-hidden bg-white py-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div
            className="marquee-track items-center gap-6"
            data-running={!prefersReduced ? "true" : "false"}
          >
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
              <div
                key={`${logo.id}-${idx}`}
                aria-hidden={idx >= CLIENT_LOGOS.length}
                className="flex shrink-0 items-center gap-3 px-5 py-1"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FDF2F4] font-heading text-xs font-bold text-[#8B1E2B]">
                  {logo.name.slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <div className="font-heading text-sm font-bold text-[#0F172A]">
                    {logo.name}
                  </div>
                  <div className="text-xs text-[#475569]">{logo.sector}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
