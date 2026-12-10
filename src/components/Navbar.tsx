"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight, ChevronDown, Lock, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

interface NavbarProps {
  onOpenConsultation: (context?: { source?: string; packageName?: string }) => void;
}

type MegaMenuId = "produk";

interface MegaSubItem {
  title: string;
  description: string;
  href: string;
}

interface MegaCategory {
  id: string;
  label: string;
  items: MegaSubItem[];
}

const MEGA_MENUS: Record<
  MegaMenuId,
  { label: string; categories: MegaCategory[] }
> = {
  produk: {
    label: "Produk",
    categories: [
      {
        id: "penawaran-utama",
        label: "Dua Lini Utama",
        items: [
          {
            title: "Produk Digital",
            description:
              "Template website, sistem kasir, & kit siap pakai yang langsung bisa diunduh dan digunakan.",
            href: "/produk-digital",
          },
          {
            title: "Jasa Website",
            description:
              "Pembuatan website company profile, toko online, & aplikasi web kustom sesuai kebutuhan bisnis.",
            href: "/#harga",
          },
        ],
      },
      {
        id: "akses-cepat",
        label: "Akses Cepat",
        items: [
          {
            title: "Katalog Produk Digital",
            description:
              "CakraPOS, Starter Kit Toko Online QRIS, hingga Template Company Profile.",
            href: "/produk-digital",
          },
          {
            title: "Simulasi Paket Custom",
            description:
              "Hitung perkiraan biaya dan durasi pengerjaan proyek website khusus Anda.",
            href: "/custom-pack",
          },
        ],
      },
    ],
  },
};

export function Navbar({ onOpenConsultation }: NavbarProps) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MegaMenuId | null>(null);
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const [portalOpen, setPortalOpen] = useState(false);
  const [portalEmail, setPortalEmail] = useState("");
  const [portalCode, setPortalCode] = useState("");
  const [portalNotice, setPortalNotice] = useState<string | null>(null);

  const headerRef = useRef<HTMLElement | null>(null);
  const portalDialogRef = useRef<HTMLDialogElement | null>(null);
  const portalTitleId = useId();
  const portalFieldId = useId();
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const isPastThreshold = latest > 40;
    if (isPastThreshold !== scrolled) {
      setScrolled(isPastThreshold);
    }
  });

  useEffect(() => {
    const dialog = portalDialogRef.current;
    if (!dialog) return;
    if (portalOpen && !dialog.open) {
      dialog.showModal();
    } else if (!portalOpen && dialog.open) {
      dialog.close();
    }
  }, [portalOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const openMenu = (id: MegaMenuId) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    if (activeMenu !== id) {
      setActiveCategoryIdx(0);
    }
    setActiveMenu(id);
  };

  const scheduleClose = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  const currentMega = activeMenu ? MEGA_MENUS[activeMenu] : null;
  const currentCategory =
    currentMega?.categories[activeCategoryIdx] ?? currentMega?.categories[0];

  const handlePortalSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!portalEmail.trim() || !portalCode.trim()) {
      setPortalNotice("Masukkan email terdaftar dan kode proyek Anda.");
      return;
    }
    setPortalNotice(
      "Kode proyek belum ditemukan. Hubungi manajer proyek Anda untuk aktivasi akses portal."
    );
  };

  return (
    <>
      <header ref={headerRef} className="sticky top-0 z-40 w-full">
        {/* Top Announcement Bar */}
        <div className="border-b border-slate-200/80 bg-[#F8FAFC] px-4 py-2 text-center text-xs tracking-[0.015em] text-slate-600">
          <span>
            Konsultasi Pembuatan Website &amp; Audit Gratis untuk Bisnis Indonesia •{" "}
          </span>
          <button
            type="button"
            onClick={() => onOpenConsultation({ source: "Top Announcement Bar" })}
            className="cursor-pointer font-semibold text-[#8B1E2B] hover:underline"
          >
            Jadwalkan Sekarang →
          </button>
        </div>

        {/* Studio Glass Navigation Bar */}
        <div
          onMouseLeave={scheduleClose}
          className={`relative transition-all duration-300 ${
            scrolled
              ? "bg-white/85 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.1)] backdrop-blur-md"
              : "bg-white/95"
          }`}
        >
          <div
            className={`mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 transition-all duration-300 sm:px-8 ${
              scrolled ? "h-16" : "h-20"
            }`}
          >
            {/* Left: Image Brand Only */}
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/assets/icon/CakraIcon.png"
                alt="CakraWeb"
                width={180}
                height={48}
                priority
                className="h-10 w-auto shrink-0 object-contain sm:h-11"
              />
            </Link>

            {/* Center: Clean Studio Nav Links */}
            <nav
              aria-label="Navigasi utama"
              className="hidden items-center gap-1 rounded-full bg-[#F8FAFC] px-2 py-1 lg:flex"
            >
              <button
                type="button"
                aria-expanded={activeMenu === "produk"}
                onMouseEnter={() => openMenu("produk")}
                onClick={() =>
                  activeMenu === "produk"
                    ? setActiveMenu(null)
                    : openMenu("produk")
                }
                className={`inline-flex h-9 cursor-pointer items-center gap-1 rounded-full px-4 text-sm font-medium tracking-[0.015em] transition-colors ${
                  activeMenu === "produk"
                    ? "bg-white text-[#8B1E2B] shadow-xs"
                    : "text-[#475569] hover:text-[#0F172A]"
                }`}
              >
                <span>Produk</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    activeMenu === "produk" ? "rotate-180 text-[#8B1E2B]" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <Link
                href="/#harga"
                onMouseEnter={() => setActiveMenu(null)}
                className="inline-flex h-9 items-center rounded-full px-4 text-sm font-medium tracking-[0.015em] text-[#475569] transition-colors hover:bg-white hover:text-[#0F172A]"
              >
                Harga
              </Link>

              <Link
                href="/#testimoni"
                onMouseEnter={() => setActiveMenu(null)}
                className="inline-flex h-9 items-center rounded-full px-4 text-sm font-medium tracking-[0.015em] text-[#475569] transition-colors hover:bg-white hover:text-[#0F172A]"
              >
                Testimoni
              </Link>

              <Link
                href="/#faq"
                onMouseEnter={() => setActiveMenu(null)}
                className="inline-flex h-9 items-center rounded-full px-4 text-sm font-medium tracking-[0.015em] text-[#475569] transition-colors hover:bg-white hover:text-[#0F172A]"
              >
                FAQ
              </Link>
            </nav>

            {/* Right: Masuk (Client Portal) + Divider + Jadwalkan Konsultasi */}
            <div className="hidden items-center gap-4 lg:flex">
              <button
                type="button"
                onClick={() => {
                  setPortalNotice(null);
                  setPortalOpen(true);
                }}
                className="cursor-pointer text-sm font-semibold tracking-[0.015em] text-[#475569] transition-colors hover:text-[#8B1E2B]"
              >
                Masuk
              </button>
              <span className="h-5 w-px bg-slate-200" aria-hidden="true" />
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenConsultation({ source: "Navbar Utama" })}
                className="group relative inline-flex h-10 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-[#8B1E2B] px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#6E1420]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative">Jadwalkan Konsultasi</span>
                <ArrowRight className="relative h-4 w-4" aria-hidden="true" />
              </motion.button>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#F8FAFC] text-[#0F172A] transition-colors hover:text-[#8B1E2B] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Floating Soft-Diffused Mega Menu Panel */}
          <AnimatePresence>
            {currentMega && currentCategory && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                onMouseEnter={() => {
                  if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
                }}
                className="absolute inset-x-0 top-full hidden px-8 pt-2 lg:block"
              >
                <div className="mx-auto grid max-w-[1040px] grid-cols-12 overflow-hidden rounded-3xl bg-white shadow-[0_28px_70px_-15px_rgba(15,23,42,0.14)]">
                  {/* Left Sidebar Categories */}
                  <div className="col-span-4 bg-[#FFF8F9] p-5">
                    <div className="space-y-1">
                      {currentMega.categories.map((cat, idx) => {
                        const selected = idx === activeCategoryIdx;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onMouseEnter={() => setActiveCategoryIdx(idx)}
                            onClick={() => setActiveCategoryIdx(idx)}
                            className={`flex w-full cursor-pointer items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-semibold tracking-[0.01em] transition-colors ${
                              selected
                                ? "bg-white text-[#8B1E2B] shadow-xs"
                                : "text-[#475569] hover:text-[#0F172A]"
                            }`}
                          >
                            <span>{cat.label}</span>
                            <ArrowRight
                              className={`h-4 w-4 transition-opacity ${
                                selected ? "opacity-100" : "opacity-0"
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Sub-Items Grid */}
                  <div className="col-span-8 bg-white p-6">
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                      {currentCategory.items.map((sub) => (
                        <Link
                          key={sub.title}
                          href={sub.href}
                          onClick={() => setActiveMenu(null)}
                          className="group rounded-2xl p-3 transition-colors hover:bg-[#FFF8F9]"
                        >
                          <div className="font-heading text-sm font-semibold text-slate-900 group-hover:text-[#8B1E2B]">
                            {sub.title}
                          </div>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed tracking-[0.01em] text-slate-500">
                            {sub.description}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                id="mobile-nav-drawer"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="overflow-hidden border-t border-[#E2E8F0] bg-white lg:hidden"
              >
                <nav
                  aria-label="Navigasi seluler"
                  className="mx-auto flex max-w-[1200px] flex-col gap-1 px-5 py-4 sm:px-8"
                >
                  {[
                    { label: "Produk Digital", href: "/produk-digital" },
                    { label: "Harga Jasa Website", href: "/#harga" },
                    { label: "Testimoni", href: "/#testimoni" },
                    { label: "FAQ", href: "/#faq" },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#FDF2F4] hover:text-[#8B1E2B]"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div className="mt-3 flex flex-col gap-2 border-t border-[#E2E8F0] pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        setPortalNotice(null);
                        setPortalOpen(true);
                      }}
                      className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] px-4 text-sm font-semibold text-[#0F172A]"
                    >
                      Masuk Portal Klien
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onOpenConsultation({ source: "Menu Seluler" });
                      }}
                      className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#8B1E2B] px-4 text-sm font-semibold text-white hover:bg-[#6E1420]"
                    >
                      <span>Jadwalkan Konsultasi</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Lightweight Client Portal Access Modal */}
      <dialog
        ref={portalDialogRef}
        aria-labelledby={portalTitleId}
        onClose={() => setPortalOpen(false)}
        {...({ closedby: "any" } as Record<string, string>)}
        className="w-[min(92vw,440px)] rounded-2xl border border-[#E2E8F0] bg-white p-6 text-[#0F172A] shadow-2xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDF2F4] text-[#8B1E2B]">
              <Lock className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h1
                id={portalTitleId}
                className="font-heading text-lg font-bold text-[#0F172A]"
              >
                Portal Klien CakraWeb
              </h1>
              <p className="text-xs text-[#475569]">
                Pantau progres proyek &amp; faktur Anda
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPortalOpen(false)}
            aria-label="Tutup portal klien"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handlePortalSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor={`${portalFieldId}-email`}
              className="block text-xs font-semibold text-[#0F172A]"
            >
              Email Terdaftar
            </label>
            <input
              id={`${portalFieldId}-email`}
              type="email"
              autoComplete="email"
              autoFocus
              value={portalEmail}
              onChange={(e) => setPortalEmail(e.target.value)}
              placeholder="nama@perusahaan.co.id"
              className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm text-[#0F172A] focus:border-[#8B1E2B]"
            />
          </div>

          <div>
            <label
              htmlFor={`${portalFieldId}-code`}
              className="block text-xs font-semibold text-[#0F172A]"
            >
              Kode Proyek
            </label>
            <input
              id={`${portalFieldId}-code`}
              type="text"
              value={portalCode}
              onChange={(e) => setPortalCode(e.target.value)}
              placeholder="Contoh: CW-2026-08"
              className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm text-[#0F172A] focus:border-[#8B1E2B]"
            />
          </div>

          {portalNotice && (
            <p className="rounded-xl border border-[#F5D0D5] bg-[#FDF2F4] px-3.5 py-2.5 text-xs font-medium text-[#8B1E2B]">
              {portalNotice}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-xl bg-[#8B1E2B] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#6E1420]"
          >
            Masuk ke Portal
          </button>
        </form>
      </dialog>
    </>
  );
}
