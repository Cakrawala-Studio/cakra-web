"use client";

import { DIGITAL_PRODUCTS, type DigitalProductItem } from "@/src/data/cakraweb";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { DigitalProductCard } from "./DigitalProductCard";

interface FeaturedDigitalProductsSectionProps {
  onBuy: (product: DigitalProductItem) => void;
}

export function FeaturedDigitalProductsSection({
  onBuy,
}: FeaturedDigitalProductsSectionProps) {
  const prefersReduced = useReducedMotion();
  const featured = DIGITAL_PRODUCTS.slice(0, 3);

  return (
    <section id="produk-unggulan" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="max-w-xl"
          >
            <p className="text-sm font-medium tracking-[0.03em] text-[#8B1E2B]">
              produk digital unggulan
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Produk Digital Siap Pakai
            </h2>
            <p className="mt-2.5 text-base text-[#475569]">
              Template website dan sistem bisnis siap unduh untuk rilis lebih cepat.
            </p>
          </motion.div>

          <Link
            href="/produk-digital"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#8B1E2B] hover:underline"
          >
            <span>Lihat Semua 6 Produk</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <DigitalProductCard
              key={product.id}
              product={product}
              onBuy={onBuy}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
