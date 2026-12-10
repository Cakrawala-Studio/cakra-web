"use client";

import type { DigitalProductItem } from "@/src/data/cakraweb";
import { MotionConfig } from "framer-motion";
import { useState } from "react";
import { ClientMarqueeStats } from "./ClientMarqueeStats";
import {
  ConsultationModal,
  type ConsultationContext,
} from "./ConsultationModal";
import { DigitalProductCheckoutModal } from "./DigitalProductCheckoutModal";
import { FaqSection } from "./FaqSection";
import { FeaturedDigitalProductsSection } from "./FeaturedDigitalProductsSection";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import { PreFooterAndFooter } from "./PreFooterAndFooter";
import { PricingFaqSection } from "./PricingFaqSection";
import { ScrollProgressBar } from "./ScrollProgressBar";
import { TestimonialsMarqueeSection } from "./TestimonialsMarqueeSection";

export function CakraWebApp() {
  const [checkoutProduct, setCheckoutProduct] =
    useState<DigitalProductItem | null>(null);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationKey, setConsultationKey] = useState(0);
  const [consultationContext, setConsultationContext] =
    useState<ConsultationContext | null>(null);

  const openConsultation = (context?: ConsultationContext) => {
    setConsultationContext(context ?? null);
    setConsultationKey((prev) => prev + 1);
    setConsultationOpen(true);
  };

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

      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection onOpenConsultation={openConsultation} />
        <ClientMarqueeStats />
        <FeaturedDigitalProductsSection onBuy={setCheckoutProduct} />
        <PricingFaqSection onOpenConsultation={openConsultation} />
        <TestimonialsMarqueeSection />
        <FaqSection onOpenConsultation={openConsultation} />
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
