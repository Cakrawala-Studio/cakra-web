"use client";

import {
  DIGITAL_PRODUCTS,
  DIGITAL_PRODUCT_CATEGORIES,
  type DigitalProductCategory,
  type DigitalProductItem,
} from "@/src/data/cakraweb";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import {
  ConsultationModal,
  type ConsultationContext,
} from "./ConsultationModal";
import { DigitalProductCard } from "./DigitalProductCard";
import { DigitalProductCheckoutModal } from "./DigitalProductCheckoutModal";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { Navbar } from "./Navbar";
import { PreFooterAndFooter } from "./PreFooterAndFooter";
import { ScrollProgressBar } from "./ScrollProgressBar";

export function DigitalProductsPage() {
  const [activeCategory, setActiveCategory] =
    useState<DigitalProductCategory>("Semua Produk");
  const [checkoutProduct, setCheckoutProduct] =
    useState<DigitalProductItem | null>(null);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationKey, setConsultationKey] = useState(0);
  const [consultationContext, setConsultationContext] =
    useState<ConsultationContext | null>(null);

  const prefersReduced = useReducedMotion();

  const openConsultation = (context?: ConsultationContext) => {
    setConsultationContext(context ?? null);
    setConsultationKey((prev) => prev + 1);
    setConsultationOpen(true);
  };

  const filteredProducts =
    activeCategory === "Semua Produk"
      ? DIGITAL_PRODUCTS
      : DIGITAL_PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="skip-link fixed top-3 left-3 z-50 rounded-xl bg-[#8B1E2B] px-4 py-2 text-sm font-semibold text-white shadow-lg"
      >
        Lewati ke konten utama
      </a>

      <ScrollProgressBar />
      <Navbar onOpenConsultation={openConsultation} />

      <main id="main-content" tabIndex={-1} className="bg-white outline-none">
        <section className="bg-white pt-14 pb-24 sm:pt-20">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium tracking-[0.03em] text-[#8B1E2B]">
                katalog produk siap pakai
              </p>
              <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
                Produk Digital Siap Pakai
              </h1>
              <p className="mt-3 text-base text-[#475569]">
                Hemat waktu pengembangan dengan aset website, sistem bisnis, dan
                template siap rilis.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter kategori produk digital"
              className="mt-8 inline-flex flex-wrap gap-1.5 rounded-full bg-[#F8FAFC] p-1.5"
            >
              {DIGITAL_PRODUCT_CATEGORIES.map((category) => {
                const selected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(category)}
                    className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      selected
                        ? "text-white"
                        : "text-[#475569] hover:text-[#0F172A]"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="digital-product-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#8B1E2B]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            <motion.div
              layout={!prefersReduced}
              className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout={!prefersReduced}
                    initial={
                      prefersReduced ? false : { opacity: 0, scale: 0.97 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      prefersReduced ? undefined : { opacity: 0, scale: 0.97 }
                    }
                    transition={{ duration: 0.24 }}
                    className="flex"
                  >
                    <DigitalProductCard
                      product={product}
                      onBuy={setCheckoutProduct}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>
      </main>

      <PreFooterAndFooter onOpenConsultation={openConsultation} />
      <FloatingWhatsApp />

      <DigitalProductCheckoutModal
        key={checkoutProduct?.id ?? "closed"}
        product={checkoutProduct}
        onClose={() => setCheckoutProduct(null)}
      />

      <ConsultationModal
        key={consultationKey}
        open={consultationOpen}
        context={consultationContext}
        onClose={() => setConsultationOpen(false)}
      />
    </MotionConfig>
  );
}
