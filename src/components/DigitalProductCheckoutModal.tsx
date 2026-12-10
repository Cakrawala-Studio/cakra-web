"use client";

import type { DigitalProductItem } from "@/src/data/cakraweb";
import { motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  CheckCircle2,
  CreditCard,
  Mail,
  QrCode,
  ShoppingBag,
  X,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

interface DigitalProductCheckoutModalProps {
  product: DigitalProductItem | null;
  onClose: () => void;
}

const PAYMENT_METHODS = [
  {
    id: "qris",
    label: "QRIS Instan",
    hint: "Scan dari GoPay, OVO, Dana, BCA, atau bank lainnya",
    icon: QrCode,
  },
  {
    id: "va",
    label: "Virtual Account",
    hint: "BCA, Mandiri, BNI, BRI — verifikasi otomatis",
    icon: CreditCard,
  },
  {
    id: "transfer",
    label: "Transfer Bank",
    hint: "Transfer manual ke rekening perusahaan",
    icon: Building2,
  },
] as const;

export function DigitalProductCheckoutModal({
  product,
  onClose,
}: DigitalProductCheckoutModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pressedOutsideRef = useRef(false);
  const titleId = useId();
  const emailId = useId();
  const prefersReduced = useReducedMotion();

  const [paymentMethod, setPaymentMethod] =
    useState<(typeof PAYMENT_METHODS)[number]["id"]>("qris");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [purchased, setPurchased] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [product]);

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

  const handleCheckout = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError("Masukkan alamat email yang valid untuk pengiriman file.");
      return;
    }
    setEmailError(null);
    setPurchased(true);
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
      className="w-[min(94vw,540px)] rounded-2xl border border-[#E2E8F0] bg-white p-0 text-[#0F172A] shadow-2xl"
    >
      {product && (
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B1E2B]">
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Checkout Cepat Produk Digital</span>
              </div>
              <h1
                id={titleId}
                className="mt-1.5 font-heading text-lg font-bold text-[#0F172A] sm:text-xl"
              >
                {purchased ? "Pesanan Berhasil Dibuat" : product.name}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Tutup modal checkout"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#8B1E2B] hover:text-[#8B1E2B]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {purchased ? (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="py-6 text-center"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-heading text-xl font-bold text-[#0F172A]">
                Instruksi Pembayaran Terkirim
              </h2>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#475569]">
                Tautan pembayaran{" "}
                <strong className="text-[#0F172A]">{product.price}</strong> dan
                akses unduh otomatis akan dikirim ke{" "}
                <strong className="text-[#0F172A]">{email}</strong>.
              </p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="mt-6 inline-flex h-11 cursor-pointer items-center justify-center rounded-xl bg-[#8B1E2B] px-6 text-sm font-semibold text-white hover:bg-[#6E1420]"
              >
                Selesai
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleCheckout} noValidate className="mt-5 space-y-5">
              {/* Package Contents Summary */}
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#475569]">
                    Isi Paket yang Didapat
                  </span>
                  <span className="font-heading text-lg font-bold tabular-nums text-[#8B1E2B]">
                    {product.price}
                  </span>
                </div>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-[#0F172A]">
                  {product.includes.map((inc) => (
                    <li key={inc} className="inline-flex items-center gap-1.5">
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-[#8B1E2B]"
                        aria-hidden="true"
                      />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Payment Method */}
              <div>
                <div className="text-xs font-semibold text-[#0F172A]">
                  Pilih Metode Pembayaran
                </div>
                <div className="mt-2.5 space-y-2">
                  {PAYMENT_METHODS.map((method) => {
                    const Icon = method.icon;
                    const selected = paymentMethod === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        aria-pressed={selected}
                        className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors ${
                          selected
                            ? "border-[#8B1E2B] bg-[#FDF2F4]/60"
                            : "border-[#E2E8F0] bg-white hover:border-slate-300"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                            selected
                              ? "bg-[#8B1E2B] text-white"
                              : "bg-[#F8FAFC] text-[#475569]"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-[#0F172A]">
                            {method.label}
                          </div>
                          <div className="text-xs text-[#475569]">
                            {method.hint}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Delivery Email */}
              <div>
                <label
                  htmlFor={emailId}
                  className="block text-xs font-semibold text-[#0F172A]"
                >
                  Email Pengiriman File &amp; Lisensi *
                </label>
                <div className="relative mt-1.5">
                  <Mail
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id={emailId}
                    type="email"
                    autoComplete="email"
                    autoFocus
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(emailError)}
                    placeholder="nama@emailanda.com"
                    className="h-11 w-full rounded-xl border border-[#E2E8F0] bg-white pr-3.5 pl-10 text-sm text-[#0F172A] focus:border-[#8B1E2B]"
                  />
                </div>
                {emailError && (
                  <p className="mt-1.5 text-xs font-medium text-[#8B1E2B]">
                    {emailError}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-[#E2E8F0] pt-4">
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  className="inline-flex h-11 cursor-pointer items-center justify-center rounded-xl border border-[#E2E8F0] px-4 text-sm font-semibold text-[#475569]"
                >
                  Batal
                </button>
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex h-11 cursor-pointer items-center justify-center rounded-xl bg-[#8B1E2B] px-6 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#6E1420]"
                >
                  Bayar &amp; Unduh Sekarang
                </motion.button>
              </div>
            </form>
          )}
        </div>
      )}
    </dialog>
  );
}
