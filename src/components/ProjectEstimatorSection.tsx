"use client";

import {
  ESTIMATOR_ADDONS,
  ESTIMATOR_SCALES,
  ESTIMATOR_TYPES,
} from "@/src/data/cakraweb";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Clock, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";

export interface EstimatorSummary {
  websiteType: string;
  scale: string;
  addons: string[];
  priceRange: string;
  timeline: string;
}

interface ProjectEstimatorSectionProps {
  onSendEstimate: (summary: EstimatorSummary) => void;
}

function formatJuta(amount: number): string {
  const rounded = Math.round(amount * 10) / 10;
  const rupiah = Math.round(rounded * 1_000_000);
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(rupiah);
}

export function ProjectEstimatorSection({
  onSendEstimate,
}: ProjectEstimatorSectionProps) {
  const [selectedTypeId, setSelectedTypeId] = useState(ESTIMATOR_TYPES[1].id);
  const [scaleIndex, setScaleIndex] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    "advanced-seo",
  ]);
  const prefersReduced = useReducedMotion();

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const calculation = useMemo(() => {
    const typeObj =
      ESTIMATOR_TYPES.find((t) => t.id === selectedTypeId) ?? ESTIMATOR_TYPES[0];
    const scaleObj = ESTIMATOR_SCALES[scaleIndex] ?? ESTIMATOR_SCALES[0];
    const addonObjs = ESTIMATOR_ADDONS.filter((a) =>
      selectedAddons.includes(a.id)
    );

    const addonsMin = addonObjs.reduce((acc, a) => acc + a.minJuta, 0);
    const addonsMax = addonObjs.reduce((acc, a) => acc + a.maxJuta, 0);
    const addonsWeeks = addonObjs.reduce((acc, a) => acc + a.extraWeeks, 0);

    const minJuta = typeObj.baseMinJuta * scaleObj.multiplier + addonsMin;
    const maxJuta = typeObj.baseMaxJuta * scaleObj.multiplier + addonsMax;
    const minWeeks = Math.max(
      2,
      Math.round(typeObj.baseWeeks + scaleObj.extraWeeks + addonsWeeks)
    );
    const maxWeeks = minWeeks + 2;

    const priceRange = `${formatJuta(minJuta)} - ${formatJuta(maxJuta)}`;
    const timeline = `${minWeeks} - ${maxWeeks} Minggu Kerja`;

    return {
      typeObj,
      scaleObj,
      addonObjs,
      minJuta,
      maxJuta,
      priceRange,
      timeline,
    };
  }, [selectedTypeId, scaleIndex, selectedAddons]);

  const handleSend = () => {
    onSendEstimate({
      websiteType: calculation.typeObj.label,
      scale: calculation.scaleObj.label,
      addons: calculation.addonObjs.map((a) => a.label),
      priceRange: calculation.priceRange,
      timeline: calculation.timeline,
    });
  };

  return (
    <section
      id="estimator"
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
            simulasi anggaran
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Hitung Estimasi Biaya &amp; Durasi Proyek
          </h2>
          <p className="mt-2.5 text-base text-[#475569]">
            Pilih jenis website dan fitur tambahan untuk melihat perkiraan biaya.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Configuration Panel */}
          <div className="space-y-8 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            {/* 1. Website Type */}
            <div>
              <div className="font-heading text-sm font-bold text-[#0F172A]">
                1. Pilih Jenis Website atau Aplikasi
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ESTIMATOR_TYPES.map((item) => {
                  const isActive = item.id === selectedTypeId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedTypeId(item.id)}
                      aria-pressed={isActive}
                      className={`cursor-pointer rounded-xl border p-4 text-left transition-all ${
                        isActive
                          ? "border-[#8B1E2B] bg-[#FDF2F4]/70 ring-1 ring-[#8B1E2B]"
                          : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-heading text-sm font-bold text-[#0F172A]">
                          {item.label}
                        </span>
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                            isActive
                              ? "border-[#8B1E2B] bg-[#8B1E2B] text-white"
                              : "border-[#CBD5E1]"
                          }`}
                        >
                          {isActive && <Check className="h-3 w-3" aria-hidden="true" />}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                        {item.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Page Scale / Complexity */}
            <div className="border-t border-[#E2E8F0] pt-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="estimator-scale-range"
                  className="font-heading text-sm font-bold text-[#0F172A]"
                >
                  2. Skala Halaman &amp; Kompleksitas Alur
                </label>
                <span className="rounded-md bg-[#FDF2F4] px-2.5 py-0.5 text-xs font-semibold text-[#8B1E2B]">
                  {calculation.scaleObj.label}
                </span>
              </div>

              <input
                id="estimator-scale-range"
                type="range"
                min={0}
                max={ESTIMATOR_SCALES.length - 1}
                step={1}
                value={scaleIndex}
                onChange={(e) => setScaleIndex(Number(e.target.value))}
                className="cakra-slider mt-4 w-full cursor-pointer"
              />

              <div className="mt-2 grid grid-cols-3 gap-2">
                {ESTIMATOR_SCALES.map((scale, idx) => (
                  <button
                    key={scale.id}
                    type="button"
                    onClick={() => setScaleIndex(idx)}
                    className={`cursor-pointer rounded-lg border px-2.5 py-2 text-center text-xs font-medium transition-colors ${
                      scaleIndex === idx
                        ? "border-[#8B1E2B] bg-[#FDF2F4] font-semibold text-[#8B1E2B]"
                        : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:text-[#0F172A]"
                    }`}
                  >
                    {scale.label.split(" ")[0]}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-[#475569]">
                {calculation.scaleObj.note}
              </p>
            </div>

            {/* 3. Add-on Features */}
            <div className="border-t border-[#E2E8F0] pt-7">
              <div className="font-heading text-sm font-bold text-[#0F172A]">
                3. Fitur &amp; Integrasi Tambahan (Opsional)
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ESTIMATOR_ADDONS.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                        checked
                          ? "border-[#8B1E2B] bg-[#FDF2F4]/60"
                          : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddon(addon.id)}
                        className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] accent-[#8B1E2B]"
                      />
                      <div>
                        <div className="text-xs font-semibold text-[#0F172A]">
                          {addon.label}
                        </div>
                        <div className="mt-0.5 text-xs text-[#475569]">
                          {addon.hint}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Output Card */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-2xl border border-[#F5D0D5] bg-white p-6 shadow-[0_20px_50px_-24px_rgba(139,30,43,0.22)] sm:p-8">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B1E2B]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Estimasi Otomatis</span>
                </span>
                <span className="rounded-full bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#475569]">
                  Transparan &amp; Tanpa Biaya Tersembunyi
                </span>
              </div>

              <div className="mt-5">
                <div className="text-xs font-medium text-[#475569]">
                  Perkiraan Rentang Investasi
                </div>
                <motion.div
                  key={calculation.priceRange}
                  initial={prefersReduced ? false : { opacity: 0.4, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className="mt-1.5 font-heading text-2xl font-bold tracking-tight tabular-nums text-[#0F172A] sm:text-[26px]"
                >
                  {calculation.priceRange}
                </motion.div>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FDF2F4] text-[#8B1E2B]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#475569]">
                    Estimasi Waktu Pengerjaan
                  </div>
                  <div className="font-heading text-sm font-bold text-[#0F172A]">
                    {calculation.timeline}
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-[#E2E8F0] pt-5 text-xs">
                <div className="flex justify-between gap-4">
                  <span className="text-[#475569]">Jenis Proyek</span>
                  <span className="font-semibold text-[#0F172A]">
                    {calculation.typeObj.label}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#475569]">Skala Halaman</span>
                  <span className="font-semibold text-[#0F172A]">
                    {calculation.scaleObj.label}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#475569]">Fitur Tambahan</span>
                  <span className="text-right font-semibold text-[#0F172A]">
                    {calculation.addonObjs.length > 0
                      ? `${calculation.addonObjs.length} modul dipilih`
                      : "Tidak ada"}
                  </span>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSend}
                className="group relative mt-7 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#8B1E2B] px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#6E1420]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative">Kirim Estimasi ke Tim Kami</span>
                <ArrowUpRight className="relative h-4 w-4" aria-hidden="true" />
              </motion.button>

              <p className="mt-3 text-center text-xs leading-relaxed text-[#475569]">
                Angka di atas adalah estimasi awal. Proposal resmi disusun setelah
                sesi konsultasi kebutuhan bersama tim kami.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
