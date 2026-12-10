"use client";

import type { EstimatorSummary } from "./ProjectEstimatorSection";
import { WHATSAPP_NUMBER } from "@/src/data/cakraweb";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

export interface ConsultationContext {
  source?: string;
  packageName?: string;
  estimator?: EstimatorSummary;
}

interface ConsultationModalProps {
  open: boolean;
  context: ConsultationContext | null;
  onClose: () => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  whatsapp?: string;
  company?: string;
}

export function ConsultationModal({
  open,
  context,
  onClose,
}: ConsultationModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pressedOutsideRef = useRef(false);
  const titleId = useId();
  const baseId = useId();
  const prefersReduced = useReducedMotion();

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [projectType, setProjectType] = useState(() => {
    if (context?.estimator) return context.estimator.websiteType;
    if (context?.packageName) return context.packageName;
    return "Company Profile";
  });
  const [notes, setNotes] = useState(() => {
    if (context?.estimator) {
      const addonsText =
        context.estimator.addons.length > 0
          ? context.estimator.addons.join(", ")
          : "Tidak ada modul tambahan";
      return (
        `Konfigurasi Estimator:\n` +
        `- Jenis: ${context.estimator.websiteType}\n` +
        `- Skala: ${context.estimator.scale}\n` +
        `- Fitur Tambahan: ${addonsText}\n` +
        `- Rentang Estimasi: ${context.estimator.priceRange} (${context.estimator.timeline})`
      );
    }
    if (context?.packageName) {
      return `Tertarik berdiskusi mengenai ${context.packageName} (via ${
        context.source ?? "Website"
      }).`;
    }
    return "";
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  // Sync native <dialog> top-layer state with open prop
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const isOutside = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Masukkan nama lengkap Anda (minimal 2 karakter).";
    }
    if (!company.trim()) {
      nextErrors.company = "Masukkan nama perusahaan atau merek bisnis Anda.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Masukkan alamat email bisnis yang valid.";
    }
    const digits = whatsapp.replace(/\D/g, "");
    if (!digits || digits.length < 9) {
      nextErrors.whatsapp = "Masukkan nomor WhatsApp aktif (minimal 9 digit).";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleClose = () => {
    dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onPointerDown={(e) => {
        if (!("closedBy" in HTMLDialogElement.prototype)) {
          pressedOutsideRef.current = isOutside(e);
        }
      }}
      onPointerUp={(e) => {
        if (
          !("closedBy" in HTMLDialogElement.prototype) &&
          pressedOutsideRef.current &&
          isOutside(e)
        ) {
          dialogRef.current?.close();
        }
        pressedOutsideRef.current = false;
      }}
      {...({ closedby: "any" } as Record<string, string>)}
      className="w-[min(94vw,600px)] rounded-2xl border border-[#E2E8F0] bg-white p-0 text-[#0F172A] shadow-2xl"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F5D0D5] bg-[#FDF2F4] px-3 py-1 text-xs font-semibold text-[#8B1E2B]">
              <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Jadwalkan Konsultasi Teknis</span>
            </div>
            <h1
              id={titleId}
              className="mt-2.5 font-heading text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl"
            >
              {submitted
                ? "Permintaan Konsultasi Diterima"
                : "Ceritakan Kebutuhan Proyek Anda"}
            </h1>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Tutup formulir konsultasi"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] transition-colors hover:border-[#8B1E2B] hover:text-[#8B1E2B]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            className="py-6 text-center"
          >
            <motion.div
              initial={prefersReduced ? false : { scale: 0.5, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.05 }}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#F5D0D5] bg-[#FDF2F4] text-[#8B1E2B]"
            >
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </motion.div>

            <h2 className="mt-5 font-heading text-xl font-bold text-[#0F172A]">
              Terima kasih, {name}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#475569]">
              Tim Solution Architect CakraWeb telah menerima ringkasan proyek
              untuk <strong className="text-[#0F172A]">{company}</strong>. Kami
              akan menghubungi Anda melalui WhatsApp ({whatsapp}) atau email (
              {email}) maksimal dalam 1x24 jam kerja.
            </p>

            <div className="mt-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-left text-xs text-[#475569]">
              <div className="flex items-center gap-1.5 font-semibold text-[#0F172A]">
                <Sparkles className="h-3.5 w-3.5 text-[#8B1E2B]" aria-hidden="true" />
                <span>Ringkasan yang Tercatat</span>
              </div>
              <div className="mt-2 space-y-1">
                <div>Kebutuhan Utama: {projectType}</div>
                {context?.estimator && (
                  <div>Estimasi Awal: {context.estimator.priceRange}</div>
                )}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  `Halo tim CakraWeb, saya ${name} dari ${company}.\nKebutuhan: ${projectType}\n${
                    notes ? `Catatan:\n${notes}` : ""
                  }`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Lanjutkan via WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleClose}
                className="inline-flex h-11 cursor-pointer items-center justify-center rounded-xl border border-[#E2E8F0] bg-white px-5 text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC]"
              >
                Tutup
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            {context?.estimator && (
              <div className="rounded-xl border border-[#F5D0D5] bg-[#FDF2F4] p-3.5 text-xs">
                <div className="font-semibold text-[#8B1E2B]">
                  Data Estimator Terlampir Otomatis
                </div>
                <div className="mt-1 text-[#0F172A]">
                  {context.estimator.websiteType} · {context.estimator.scale} ·{" "}
                  <span className="font-semibold">
                    {context.estimator.priceRange}
                  </span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`${baseId}-name`}
                  className="block text-xs font-semibold text-[#0F172A]"
                >
                  Nama Lengkap *
                </label>
                <input
                  id={`${baseId}-name`}
                  type="text"
                  autoComplete="name"
                  autoFocus
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? `${baseId}-name-err` : undefined}
                  placeholder="Contoh: Budi Santoso"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#8B1E2B]"
                />
                {errors.name && (
                  <p
                    id={`${baseId}-name-err`}
                    className="mt-1 text-xs font-medium text-[#8B1E2B]"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={`${baseId}-company`}
                  className="block text-xs font-semibold text-[#0F172A]"
                >
                  Perusahaan / Merek *
                </label>
                <input
                  id={`${baseId}-company`}
                  type="text"
                  autoComplete="organization"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  aria-invalid={Boolean(errors.company)}
                  aria-describedby={
                    errors.company ? `${baseId}-company-err` : undefined
                  }
                  placeholder="Contoh: PT Maju Bersama"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#8B1E2B]"
                />
                {errors.company && (
                  <p
                    id={`${baseId}-company-err`}
                    className="mt-1 text-xs font-medium text-[#8B1E2B]"
                  >
                    {errors.company}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`${baseId}-email`}
                  className="block text-xs font-semibold text-[#0F172A]"
                >
                  Email Bisnis *
                </label>
                <input
                  id={`${baseId}-email`}
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? `${baseId}-email-err` : undefined
                  }
                  placeholder="nama@perusahaan.co.id"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#8B1E2B]"
                />
                {errors.email && (
                  <p
                    id={`${baseId}-email-err`}
                    className="mt-1 text-xs font-medium text-[#8B1E2B]"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={`${baseId}-wa`}
                  className="block text-xs font-semibold text-[#0F172A]"
                >
                  Nomor WhatsApp *
                </label>
                <input
                  id={`${baseId}-wa`}
                  type="tel"
                  autoComplete="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  aria-invalid={Boolean(errors.whatsapp)}
                  aria-describedby={
                    errors.whatsapp ? `${baseId}-wa-err` : undefined
                  }
                  placeholder="0812-3456-7890"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#8B1E2B]"
                />
                {errors.whatsapp && (
                  <p
                    id={`${baseId}-wa-err`}
                    className="mt-1 text-xs font-medium text-[#8B1E2B]"
                  >
                    {errors.whatsapp}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor={`${baseId}-type`}
                className="block text-xs font-semibold text-[#0F172A]"
              >
                Layanan / Paket yang Dibutuhkan
              </label>
              <input
                id={`${baseId}-type`}
                type="text"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm font-medium text-[#0F172A] focus:border-[#8B1E2B]"
              />
            </div>

            <div>
              <label
                htmlFor={`${baseId}-notes`}
                className="block text-xs font-semibold text-[#0F172A]"
              >
                Ringkasan Kebutuhan Proyek
              </label>
              <textarea
                id={`${baseId}-notes`}
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ceritakan target peluncuran, integrasi yang diinginkan, atau kendala website saat ini."
                className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#8B1E2B]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#E2E8F0] pt-4">
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex h-11 cursor-pointer items-center justify-center rounded-xl border border-[#E2E8F0] px-4 text-sm font-semibold text-[#475569] hover:text-[#0F172A]"
              >
                Batal
              </button>
              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                className="inline-flex h-11 cursor-pointer items-center justify-center rounded-xl bg-[#8B1E2B] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#6E1420]"
              >
                Kirim Permintaan Konsultasi
              </motion.button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
