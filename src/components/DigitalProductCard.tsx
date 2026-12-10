"use client";

import type { DigitalProductItem } from "@/src/data/cakraweb";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import Image from "next/image";

export function DigitalProductCard({
  product,
  onBuy,
}: {
  product: DigitalProductItem;
  onBuy: (item: DigitalProductItem) => void;
}) {
  return (
    <article className="group flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#8B1E2B]/40 hover:shadow-md">
      <div>
        {/* Product Image Preview */}
        <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-100 bg-[#F8FAFC]">
          <Image
            src={product.imageUrl}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent"
          />
          <span className="absolute top-3 left-3 rounded-full border border-[#F5D0D5] bg-white/95 px-2.5 py-0.5 text-xs font-semibold text-[#8B1E2B] shadow-xs">
            {product.category}
          </span>
        </div>

        <div className="p-5 pb-0">
          <h3 className="font-heading text-lg font-bold tracking-tight text-[#0F172A]">
            {product.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            {product.summary}
          </p>
        </div>
      </div>

      <div className="p-5 pt-4">
        <div className="border-t border-slate-100 pt-4">
          <div className="font-heading text-xl font-bold tabular-nums text-[#8B1E2B]">
            {product.price}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={product.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#8B1E2B]/40 hover:text-[#8B1E2B] sm:text-sm"
            >
              <span>Lihat Demo</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => onBuy(product)}
              className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#8B1E2B] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#6E1420] sm:text-sm"
            >
              <span>Beli Sekarang</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </div>
    </article>
  );
}
