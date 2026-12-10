"use client";

import { PRICING_COMPARISON, PRICING_TIERS } from "@/src/data/cakraweb";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Minus,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface PricingFaqSectionProps {
  onOpenConsultation: (context?: { source?: string; packageName?: string }) => void;
}

function ComparisonCell({
  value,
  highlight = false,
}: {
  value: string | boolean;
  highlight?: boolean;
}) {
  if (typeof value === "boolean") {
    return value ? (
      <span
        className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${
          highlight
            ? "bg-[#8B1E2B] text-white"
            : "bg-[#FDF2F4] text-[#8B1E2B]"
        }`}
      >
        <Check className="h-3.5 w-3.5" aria-label="Tersedia" />
      </span>
    ) : (
      <span className="inline-flex h-6 w-6 items-center justify-center text-slate-300">
        <Minus className="h-4 w-4" aria-label="Tidak termasuk" />
      </span>
    );
  }
  return (
    <span
      className={`text-xs font-semibold ${
        highlight ? "text-[#8B1E2B]" : "text-[#0F172A]"
      }`}
    >
      {value}
    </span>
  );
}

function FragmentGroup({
  group,
}: {
  group: (typeof PRICING_COMPARISON)[number];
}) {
  return (
    <>
      <tr className="border-y border-[#E2E8F0] bg-[#F8FAFC]">
        <th
          colSpan={4}
          scope="colgroup"
          className="px-6 py-2.5 text-xs font-bold tracking-wide text-[#475569] uppercase"
        >
          {group.group}
        </th>
      </tr>
      {group.rows.map((row) => (
        <tr
          key={row.feature}
          className="border-b border-[#E2E8F0] last:border-b-0"
        >
          <td className="px-6 py-3.5 text-xs font-medium text-[#475569]">
            {row.feature}
          </td>
          <td className="px-5 py-3.5">
            <ComparisonCell value={row.starter} />
          </td>
          <td className="bg-[#FDF2F4]/40 px-5 py-3.5">
            <ComparisonCell value={row.business} highlight />
          </td>
          <td className="px-5 py-3.5">
            <ComparisonCell value={row.enterprise} />
          </td>
        </tr>
      ))}
    </>
  );
}

export function PricingFaqSection({
  onOpenConsultation,
}: PricingFaqSectionProps) {
  const [showComparison, setShowComparison] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="harga"
      className="bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium tracking-[0.03em] text-[#8B1E2B]">
            investasi transparan
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Paket Harga Jelas Tanpa Biaya Tersembunyi
          </h2>
          <p className="mt-3 text-base text-[#475569]">
            Pilih paket sesuai kebutuhan usaha, seluruh aset menjadi milik Anda.
          </p>
        </motion.div>

        {/* 3 Pricing Tiers */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: prefersReduced ? 0 : 0.1 },
            },
          }}
          className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3"
        >
          {PRICING_TIERS.map((tier) => {
            const isPopular = Boolean(tier.popular);
            return (
              <motion.article
                key={tier.id}
                variants={
                  prefersReduced
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: 20 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.45, ease: "easeOut" },
                        },
                      }
                }
                className={`relative flex flex-col justify-between rounded-2xl border bg-white p-7 transition-all duration-300 ${
                  isPopular
                    ? "border-[#8B1E2B] shadow-[0_24px_50px_-22px_rgba(139,30,43,0.28)] ring-1 ring-[#8B1E2B]"
                    : "border-[#E2E8F0] shadow-xs hover:border-[#CBD5E1] hover:shadow-md"
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 right-6 rounded-full bg-[#8B1E2B] px-3.5 py-1 text-xs font-semibold text-white shadow-xs">
                    Terpopuler
                  </div>
                )}

                <div>
                  <div className="font-heading text-xl font-bold text-[#0F172A]">
                    {tier.name}
                  </div>
                  <p className="mt-1 text-sm text-[#475569]">{tier.target}</p>

                  <div className="mt-5 border-y border-[#E2E8F0] py-5">
                    <div className="font-heading text-2xl font-bold tracking-tight tabular-nums text-[#0F172A] sm:text-3xl">
                      {tier.priceLabel}
                    </div>
                    <div className="mt-1 text-xs text-[#475569]">
                      {tier.periodNote}
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-[#475569]">
                    {tier.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-[#0F172A]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#8B1E2B]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {tier.id === "enterprise-custom" ? (
                  <Link
                    href="/custom-pack"
                    className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#8B1E2B] hover:bg-[#FDF2F4] hover:text-[#8B1E2B]"
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <motion.button
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() =>
                      onOpenConsultation({
                        source: `Paket ${tier.name}`,
                        packageName: `${tier.name} (${tier.priceLabel})`,
                      })
                    }
                    className={`mt-8 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors ${
                      isPopular
                        ? "bg-[#8B1E2B] text-white hover:bg-[#6E1420]"
                        : "border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#8B1E2B] hover:bg-[#FDF2F4] hover:text-[#8B1E2B]"
                    }`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </motion.button>
                )}
              </motion.article>
            );
          })}
        </motion.div>

        {/* Collapsible Feature Comparison Table */}
        <div className="mt-10 flex flex-col items-center">
          <button
            type="button"
            aria-expanded={showComparison}
            aria-controls="pricing-comparison-table"
            onClick={() => setShowComparison((prev) => !prev)}
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-5 text-sm font-semibold text-[#0F172A] shadow-xs transition-colors hover:border-[#8B1E2B]/50 hover:text-[#8B1E2B]"
          >
            <span>
              {showComparison
                ? "Sembunyikan Perbandingan Fitur"
                : "Lihat Perbandingan Fitur Lengkap"}
            </span>
            <motion.span
              animate={{ rotate: showComparison ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="inline-flex"
            >
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {showComparison && (
              <motion.div
                id="pricing-comparison-table"
                initial={
                  prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }
                }
                animate={
                  prefersReduced
                    ? { opacity: 1 }
                    : { height: "auto", opacity: 1 }
                }
                exit={
                  prefersReduced ? undefined : { height: 0, opacity: 0 }
                }
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs"
              >
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] bg-white">
                        <th
                          scope="col"
                          className="px-6 py-4 font-heading text-xs font-bold text-[#475569]"
                        >
                          Fitur &amp; Spesifikasi
                        </th>
                        <th
                          scope="col"
                          className="px-5 py-4 font-heading text-xs font-bold text-[#0F172A]"
                        >
                          Starter UMKM
                        </th>
                        <th
                          scope="col"
                          className="bg-[#FDF2F4]/60 px-5 py-4 font-heading text-xs font-bold text-[#8B1E2B]"
                        >
                          Business (Terpopuler)
                        </th>
                        <th
                          scope="col"
                          className="px-5 py-4 font-heading text-xs font-bold text-[#0F172A]"
                        >
                          Enterprise Custom
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {PRICING_COMPARISON.map((group) => (
                        <FragmentGroup key={group.group} group={group} />
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
