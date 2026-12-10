"use client";

import { WHATSAPP_NUMBER } from "@/src/data/cakraweb";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  MessageCircle,
  ShoppingBag,
  Star,
  Users,
} from "lucide-react";
import Link from "next/link";

interface HeroSectionProps {
  onOpenConsultation?: (context?: { source?: string; packageName?: string }) => void;
}

const HERO_STATS = [
  {
    id: "clients",
    value: "150+",
    label: "Klien & Bisnis",
    icon: Users,
  },
  {
    id: "sold",
    value: "450+",
    label: "Produk Terjual",
    icon: ShoppingBag,
  },
  {
    id: "rating",
    value: "4.9/5",
    label: "Rating Kepuasan",
    icon: Star,
  },
  {
    id: "uptime",
    value: "99.9%",
    label: "Sistem Selalu Aktif",
    icon: Clock,
  },
];

export function HeroSection({ onOpenConsultation }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();

  const whatsappHeroUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Halo tim CakraWeb, saya ingin berkonsultasi mengenai pembuatan website untuk bisnis saya."
  )}`;

  return (
    <section className="relative overflow-hidden bg-white pt-16 pb-20 sm:pt-24 sm:pb-28">
      {/* Rich Animated 3-Orb Maroon Aurora Glow Behind Headline & CTA */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[540px] w-[min(100vw,1040px)] -translate-x-1/2 [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_76%)]"
      >
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  x: ["-4%", "4%"],
                  y: ["-3%", "4%"],
                  scale: [0.96, 1.08],
                }
          }
          transition={{
            duration: 9,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
          className="absolute top-8 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-[#8B1E2B]/25 blur-[100px]"
        />

        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  x: ["-8%", "6%"],
                  y: ["-6%", "8%"],
                  scale: [1, 1.1],
                }
          }
          transition={{
            duration: 12,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
          className="absolute -top-6 left-[22%] h-[360px] w-[500px] -translate-x-1/2 rounded-full bg-[#BE123C]/20 blur-[100px]"
        />

        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  x: ["8%", "-6%"],
                  y: ["6%", "-6%"],
                  scale: [1.06, 0.94],
                }
          }
          transition={{
            duration: 11,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
          className="absolute top-28 right-[8%] h-[360px] w-[520px] rounded-full bg-[#F43F5E]/25 blur-[100px]"
        />
      </div>

      <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center rounded-full border border-[#F5D0D5] bg-[#FDF2F4] px-4 py-1.5 text-xs font-medium tracking-[0.04em] text-[#8B1E2B]">
            Partner digitalisasi website bisnis Indonesia
          </div>

          <h1 className="mx-auto mt-6 max-w-3xl font-heading text-4xl leading-[1.08] font-bold tracking-tight text-slate-900 md:text-[54px]">
            Bangun Website &amp; Sistem Web untuk Mendorong Pertumbuhan Bisnis
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed tracking-[0.015em] text-slate-600 md:text-lg">
            Dari company profile yang meningkatkan kepercayaan klien, toko online
            dengan pembayaran otomatis, hingga produk digital siap pakai untuk
            mempercepat bisnis Anda.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <motion.a
              href={whatsappHeroUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#8B1E2B] px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#6E1420]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              <MessageCircle className="relative h-4 w-4" aria-hidden="true" />
              <span className="relative">Konsultasi via WhatsApp</span>
            </motion.a>

            <Link
              href="/custom-pack"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 text-sm font-semibold text-slate-800 transition-colors hover:border-[#8B1E2B] hover:bg-[#FDF2F4]/50 hover:text-[#8B1E2B]"
            >
              <span>Rancang Paket Custom</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {onOpenConsultation && (
            <p className="mt-5 text-sm text-slate-500">
              Atau{" "}
              <button
                type="button"
                onClick={() => onOpenConsultation({ source: "Hero Form Link" })}
                className="cursor-pointer font-semibold text-[#8B1E2B] hover:underline"
              >
                jadwalkan sesi konsultasi gratis
              </button>{" "}
              bersama tim kami.
            </p>
          )}
        </motion.div>

        {/* 4 Clean Minimalist Stats Cards */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-5 lg:grid-cols-4"
        >
          {HERO_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="rounded-2xl border border-slate-200/80 bg-white/95 p-6 text-center shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)] backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-[#F5D0D5] hover:shadow-md"
              >
                <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDF2F4] text-[#8B1E2B]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="mb-1 font-heading text-3xl font-extrabold tracking-tight tabular-nums text-slate-900">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-slate-500">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
