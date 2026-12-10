"use client";

import { MotionConfig } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  ConsultationModal,
  type ConsultationContext,
} from "./ConsultationModal";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { Navbar } from "./Navbar";
import { PreFooterAndFooter } from "./PreFooterAndFooter";
import {
  ProjectEstimatorSection,
  type EstimatorSummary,
} from "./ProjectEstimatorSection";
import { ScrollProgressBar } from "./ScrollProgressBar";

export function CustomPackPage() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationKey, setConsultationKey] = useState(0);
  const [consultationContext, setConsultationContext] =
    useState<ConsultationContext | null>(null);

  const openConsultation = (context?: ConsultationContext) => {
    setConsultationContext(context ?? null);
    setConsultationKey((prev) => prev + 1);
    setConsultationOpen(true);
  };

  const handleSendEstimate = (summary: EstimatorSummary) => {
    openConsultation({
      source: "Halaman Paket Custom",
      packageName: summary.websiteType,
      estimator: summary,
    });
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
        <div className="border-b border-[#E2E8F0] bg-white py-8">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#475569] transition-colors hover:text-[#8B1E2B]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Kembali ke Beranda</span>
            </Link>
          </div>
        </div>

        <ProjectEstimatorSection onSendEstimate={handleSendEstimate} />
      </main>

      <PreFooterAndFooter onOpenConsultation={openConsultation} />
      <FloatingWhatsApp />

      <ConsultationModal
        key={consultationKey}
        open={consultationOpen}
        context={consultationContext}
        onClose={() => setConsultationOpen(false)}
      />
    </MotionConfig>
  );
}
