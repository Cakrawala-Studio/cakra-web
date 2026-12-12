export type PortfolioCategory =
  | "Semua"
  | "Company Profile"
  | "E-Commerce"
  | "Web App";

export interface ClientLogo {
  id: string;
  name: string;
  sector: string;
}

export interface TrustMetric {
  id: string;
  value: number;
  suffix: string;
  decimals?: number;
  isStaticText?: string;
  label: string;
  sublabel: string;
}

export interface EstimatorWebsiteType {
  id: string;
  label: string;
  baseMinJuta: number;
  baseMaxJuta: number;
  baseWeeks: number;
  description: string;
}

export interface EstimatorAddon {
  id: string;
  label: string;
  minJuta: number;
  maxJuta: number;
  extraWeeks: number;
  hint: string;
}

export interface PortfolioItem {
  id: string;
  client: string;
  industry: string;
  category: Exclude<PortfolioCategory, "Semua">;
  title: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  primaryResult: string;
  resultLabel: string;
  challenge: string;
  solution: string;
  keyFeatures: string[];
  metrics: { label: string; value: string }[];
  year: string;
}

export interface PricingTier {
  id: string;
  name: string;
  target: string;
  priceLabel: string;
  periodNote: string;
  popular?: boolean;
  description: string;
  features: string[];
  ctaLabel: string;
}

export interface TestimonialItem {
  id: string;
  initials: string;
  avatarTone: "dark" | "maroon";
  name: string;
  roleCompany: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = "6281188804210";

export const CLIENT_LOGOS: ClientLogo[] = [
  { id: "nusalogistik", name: "NusaLogistik", sector: "Logistik & Kargo" },
  { id: "mandalaroastery", name: "Mandala Roastery", sector: "Kopi & F&B" },
  { id: "suryamedika", name: "Surya Medika", sector: "Klinik Kesehatan" },
  { id: "arthapay", name: "ArthaPay", sector: "Layanan Keuangan" },
  { id: "bumikonstruksi", name: "Bumi Konstruksi", sector: "Konstruksi" },
  { id: "pancaretail", name: "Panca Retail", sector: "Distribusi Ritel" },
  { id: "karsaedu", name: "Karsa Edu", sector: "Pendidikan" },
  { id: "viraapparel", name: "Vira Apparel", sector: "Fesyen & Ritel" },
];

export const TRUST_METRICS: TrustMetric[] = [
  {
    id: "projects",
    value: 150,
    suffix: "+",
    label: "Proyek Selesai",
    sublabel: "Website & aplikasi web aktif",
  },
  {
    id: "satisfaction",
    value: 98,
    suffix: "%",
    label: "Klien Puas",
    sublabel: "Lanjut kontrak & rekomendasikan kami",
  },
  {
    id: "uptime",
    value: 99.9,
    suffix: "%",
    decimals: 1,
    label: "Selalu Aktif",
    sublabel: "Pemantauan server otomatis harian",
  },
  {
    id: "support",
    value: 24,
    suffix: "/7",
    isStaticText: "24/7",
    label: "Dukungan Siaga",
    sublabel: "Bantuan cepat kendala & pembaruan",
  },
];

export const ESTIMATOR_TYPES: EstimatorWebsiteType[] = [
  {
    id: "landing-page",
    label: "Landing Page",
    baseMinJuta: 4.5,
    baseMaxJuta: 7,
    baseWeeks: 2,
    description: "1 halaman fokus untuk iklan & promo.",
  },
  {
    id: "company-profile",
    label: "Company Profile",
    baseMinJuta: 8.5,
    baseMaxJuta: 14,
    baseWeeks: 3,
    description: "Profil perusahaan multi-halaman & katalog.",
  },
  {
    id: "toko-online",
    label: "Toko Online",
    baseMinJuta: 16,
    baseMaxJuta: 25,
    baseWeeks: 5,
    description: "E-commerce mandiri, stok, & pesanan otomatis.",
  },
  {
    id: "custom-webapp",
    label: "Aplikasi Web Kustom",
    baseMinJuta: 28,
    baseMaxJuta: 48,
    baseWeeks: 7,
    description: "Portal agen, reservasi, atau dasbor khusus.",
  },
];

export const ESTIMATOR_SCALES = [
  {
    id: "ringkas",
    label: "Ringkas (1 - 5 Halaman)",
    multiplier: 1,
    extraWeeks: 0,
    note: "Struktur inti siap tayang cepat",
  },
  {
    id: "menengah",
    label: "Menengah (6 - 12 Halaman)",
    multiplier: 1.35,
    extraWeeks: 1,
    note: "Tampilan khusus dan halaman dinamis",
  },
  {
    id: "kompleks",
    label: "Lengkap (12+ Halaman / Divisi)",
    multiplier: 1.75,
    extraWeeks: 2,
    note: "Fitur lengkap dengan hak akses staf",
  },
];

export const ESTIMATOR_ADDONS: EstimatorAddon[] = [
  {
    id: "payment-gateway",
    label: "Pembayaran Otomatis (QRIS & VA)",
    minJuta: 3.5,
    maxJuta: 5.5,
    extraWeeks: 1,
    hint: "Status lunas otomatis tanpa cek mutasi",
  },
  {
    id: "multi-language",
    label: "Dua Bahasa (ID & EN)",
    minJuta: 2.5,
    maxJuta: 4,
    extraWeeks: 1,
    hint: "Ganti bahasa dengan satu klik",
  },
  {
    id: "advanced-seo",
    label: "Optimasi Pencarian Google",
    minJuta: 2,
    maxJuta: 3.5,
    extraWeeks: 0.5,
    hint: "Struktur halaman ramah pencarian Google",
  },
  {
    id: "api-erp",
    label: "Koneksi Pembukuan / Gudang",
    minJuta: 5,
    maxJuta: 9,
    extraWeeks: 2,
    hint: "Pesanan otomatis masuk ke catatan stok",
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "Semua",
  "Company Profile",
  "E-Commerce",
  "Web App",
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "nusa-logistik",
    client: "PT NusaLogistik",
    industry: "Logistik & Kargo",
    category: "Company Profile",
    title: "Portal Perusahaan & Cek Tarif Kargo",
    summary: "Cek estimasi ongkir kontainer & form penawaran ke WhatsApp sales.",
    imageUrl:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Aktivitas kontainer logistik modern PT NusaLogistik",
    primaryResult: "+210% Calon Klien",
    resultLabel: "Kenaikan permintaan penawaran 90 hari",
    challenge:
      "Website lama lambat saat dibuka dari HP dan calon klien kesulitan mengetahui perkiraan tarif serta cara meminta penawaran harga.",
    solution:
      "CakraWeb menata ulang tampilan website agar ringan dibuka, menambahkan kalkulator tarif pengiriman antarpulau, dan menghubungkan formulir langsung ke tim sales.",
    keyFeatures: [
      "Kalkulator Tarif Kargo",
      "Terhubung WhatsApp Sales",
      "Tampilan Rapi di HP",
      "Ramah Pencarian Google",
    ],
    metrics: [
      { label: "Pertumbuhan Prospek", value: "+210%" },
      { label: "Nilai Kecepatan", value: "99/100" },
      { label: "Waktu Buka Halaman", value: "0.8 detik" },
    ],
    year: "2026",
  },
  {
    id: "mandala-roastery",
    client: "Mandala Roastery",
    industry: "Kopi & F&B",
    category: "E-Commerce",
    title: "Toko Online Mandiri & Pasokan Kafe",
    summary: "Jualan langsung tanpa komisi marketplace dengan QRIS otomatis.",
    imageUrl:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Penyajian kopi spesialti di kedai Mandala Roastery",
    primaryResult: "+145% Omzet Online",
    resultLabel: "Pertumbuhan transaksi langsung",
    challenge:
      "Keuntungan terpotong biaya admin marketplace hingga 12%, sementara pesanan grosir kafe masih dicatat manual lewat chat sehingga stok sering selisih.",
    solution:
      "Kami membangun toko online dengan pemisahan harga eceran dan grosir, pembayaran QRIS dan transfer bank otomatis, serta hitung ongkir kurir otomatis.",
    keyFeatures: [
      "Harga Eceran & Grosir",
      "Bayar QRIS Otomatis",
      "Hitung Ongkir Kurir",
      "Stok Gudang Tersinkron",
    ],
    metrics: [
      { label: "Kenaikan Omzet", value: "+145%" },
      { label: "Belanja Lebih Cepat", value: "2.4x" },
      { label: "Selisih Stok", value: "0%" },
    ],
    year: "2026",
  },
  {
    id: "surya-medika",
    client: "Klinik Surya Medika",
    industry: "Kesehatan",
    category: "Web App",
    title: "Sistem Pendaftaran & Jadwal Dokter",
    summary: "Antrean poli online yang memangkas waktu tunggu di resepsionis.",
    imageUrl:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Ruang resepsionis klinik modern Surya Medika",
    primaryResult: "-64% Waktu Antre",
    resultLabel: "Penurunan waktu tunggu registrasi",
    challenge:
      "Antrean pendaftaran di tiga cabang klinik menumpuk di pagi hari karena pasien harus menelepon atau datang langsung untuk cek jadwal dokter.",
    solution:
      "Tim CakraWeb membuat halaman pendaftaran online dengan kuota dokter yang langsung terbarui, pengingat jadwal ke WhatsApp pasien, dan layar kontrol resepsionis.",
    keyFeatures: [
      "Daftar Antrean dari HP",
      "Jadwal Dokter Real-Time",
      "Pengingat WhatsApp",
      "Dasbor Resepsionis",
    ],
    metrics: [
      { label: "Waktu Pendaftaran", value: "-64%" },
      { label: "Pendaftar Online", value: "3.200+/bln" },
      { label: "Tingkat Kehadiran", value: "94%" },
    ],
    year: "2025",
  },
  {
    id: "bumi-konstruksi",
    client: "PT Bumi Konstruksi",
    industry: "Konstruksi",
    category: "Company Profile",
    title: "Profil Perusahaan & Galeri Dua Bahasa",
    summary: "Website Indonesia-Inggris dengan daftar proyek & sertifikasi resmi.",
    imageUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Gedung komersial hasil konstruksi PT Bumi Konstruksi",
    primaryResult: "3x Undangan Proyek",
    resultLabel: "Kenaikan undangan mitra swasta",
    challenge:
      "Profil perusahaan sebelumnya hanya berupa file PDF berukuran besar sehingga sulit dibuka oleh calon mitra melalui ponsel.",
    solution:
      "Kami memindahkan profil perusahaan ke website interaktif dua bahasa dengan filter proyek per bidang, tampilan sertifikat yang rapi, dan unduhan ringkas.",
    keyFeatures: [
      "Dua Bahasa (ID & EN)",
      "Galeri Proyek Terfilter",
      "Daftar Sertifikasi Resmi",
      "Ringan Dibuka di Ponsel",
    ],
    metrics: [
      { label: "Undangan Proyek", value: "3x lipat" },
      { label: "Pilihan Bahasa", value: "ID & EN" },
      { label: "Kemudahan Akses", value: "100/100" },
    ],
    year: "2025",
  },
  {
    id: "vira-apparel",
    client: "Vira Apparel",
    industry: "Fesyen & Ritel",
    category: "E-Commerce",
    title: "Katalog Interaktif & Toko Siap Promo",
    summary: "Tetap lancar melayani ribuan pembeli sekaligus saat promo rilis.",
    imageUrl:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Butik ritel dan koleksi busana Vira Apparel",
    primaryResult: "99.98% Lancar",
    resultLabel: "Stabil saat 12.000 pengunjung bersamaan",
    challenge:
      "Website toko online sebelumnya sering macet setiap kali merek mengadakan promo rilis koleksi baru yang ramai pengunjung.",
    solution:
      "CakraWeb menyiapkan struktur toko yang ringan menahan lonjakan pengunjung, stok yang terkunci akurat saat checkout, dan pembayaran instan.",
    keyFeatures: [
      "Tahan Lonjakan Pengunjung",
      "Stok Terkunci Akurat",
      "Pembayaran Instan",
      "Tampilan Khusus Ponsel",
    ],
    metrics: [
      { label: "Kestabilan Promo", value: "99.98%" },
      { label: "Pembeli dari HP", value: "4.6%" },
      { label: "Waktu Buka", value: "0.7 detik" },
    ],
    year: "2026",
  },
  {
    id: "panca-retail",
    client: "Panca Distribusi",
    industry: "Distribusi",
    category: "Web App",
    title: "Portal Order Agen & Stok Cabang",
    summary: "Ratusan agen daerah pesan grosir & cek tagihan secara mandiri.",
    imageUrl:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Sistem inventaris dan distribusi gudang Panca Distribusi",
    primaryResult: "Hemat 18 Jam/Mgg",
    resultLabel: "Efisiensi kerja admin faktur",
    challenge:
      "Tim admin harus menyalin ratusan pesanan WhatsApp dari agen ke catatan pembukuan setiap hari, yang sering memicu salah ketik jumlah atau kode barang.",
    solution:
      "Kami membangun portal order agen dengan batas kredit per pelanggan, persetujuan berjenjang, dan pencatatan faktur otomatis.",
    keyFeatures: [
      "Order Mandiri oleh Agen",
      "Batas Kredit Pelanggan",
      "Persetujuan Manajer",
      "Faktur Tercatat Otomatis",
    ],
    metrics: [
      { label: "Waktu Kerja Admin", value: "-18 jam/mgg" },
      { label: "Agen Aktif", value: "420+ Agen" },
      { label: "Salah Input Order", value: "0%" },
    ],
    year: "2025",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter-umkm",
    name: "Starter UMKM",
    target: "Usaha lokal & profil ringkas",
    priceLabel: "550.000-1.250.000",
    periodNote: "Sekali bayar · 10 - 14 hari kerja",
    popular: true,
    description: "Tampil di Google, hubungkan Whatsapp admin.",
    features: [
      "Hingga 5 halaman utama responsif",
      "Desain rapi sesuai warna merek",
      "Tombol chat langsung ke WhatsApp",
      "Shared hosting",
      "Free domain .web.id/.my.id 1 tahun",
      "Garansi maintenance teknis 12 hari",
    ],
    ctaLabel: "Pilih Paket Starter",
  },
  {
    id: "business",
    name: "Business",
    target: "Bisnis berkembang & toko online",
    priceLabel: "3.000.000-8.500.000",
    periodNote: "Sekali bayar · 3 - 5 minggu kerja",
    popular: false,
    description: "Ubah konten mandiri, terima QRIS, dan mudah dicari Google.",
    features: [
      "Hingga 12 page halaman website",
      "Admin Dashboard mengelola konten sendiri",
      "Muncul di Google & mesin pencari lain",
      "Metode pembayaran",
      "Free hosting 24 bulan",
      "Free domain .com/.id 1 tahun",
      "Garansi maintenance teknis 60 hari",
    ],
    ctaLabel: "Konsultasi Paket Business",
  },
  {
    id: "enterprise-custom",
    name: "Enterprise Custom",
    target: "Portal agen & aplikasi khusus",
    priceLabel: "Tanya kami",
    periodNote: "Menyesuaikan fitur permintaan",
    description: "Sistem web khusus sesuai alur kerja dan divisi perusahaan.",
    features: [
      "Sistem dasbor & portal khusus",
      "Terhubung pembukuan & stok gudang",
      "Hak akses staf tiap divisi",
      "Manajer proyek & laporan mingguan",
      "Opsi dukungan prioritas 24/7",
      "Free Virtual Private Server 24 bulan(4vCPU, 16GB RAM, 200GB SSD, 16TB BANDWIDTH)",
      "Free custom domain 2 tahun.",
      "Custom desain & fitur sesuai kebutuhan perusahaan",
      "Garansi maintenance teknis 90 hari",
    ],
    ctaLabel: "Tanyakan kami",
  },
];

export const PRICING_COMPARISON = [
  {
    group: "Tampilan & Pengelolaan",
    rows: [
      {
        feature: "Jumlah halaman utama",
        starter: "Hingga 5 halaman",
        business: "Hingga 12 halaman",
        enterprise: "Sesuai kebutuhan",
      },
      {
        feature: "Desain khusus sesuai merek",
        starter: "Tema terstandar",
        business: true,
        enterprise: true,
      },
      {
        feature: "Panel admin ubah konten mandiri",
        starter: false,
        business: true,
        enterprise: true,
      },
    ],
  },
  {
    group: "Penjualan & Integrasi",
    rows: [
      {
        feature: "Tombol WhatsApp & formulir penawaran",
        starter: true,
        business: true,
        enterprise: true,
      },
      {
        feature: "Pembayaran otomatis (QRIS & VA)",
        starter: false,
        business: "Opsional / Siap pakai",
        enterprise: true,
      },
      {
        feature: "Koneksi pembukuan & stok gudang",
        starter: false,
        business: "Notifikasi dasar",
        enterprise: "Terhubung penuh",
      },
    ],
  },
  {
    group: "Kecepatan & Garansi",
    rows: [
      {
        feature: "Kecepatan buka di ponsel",
        starter: "Cepat",
        business: "Sangat cepat (< 1 dtk)",
        enterprise: "Tahan trafik tinggi",
      },
      {
        feature: "Garansi perawatan & dukungan",
        starter: "12 hari",
        business: "60 hari",
        enterprise: "90 hari",
      },
    ],
  },
];

export const CLIENT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "rendra",
    initials: "RP",
    avatarTone: "maroon",
    name: "Rendra Pratama",
    roleCompany: "Owner - Kopi TukuLokal",
    quote:
      "Sejak punya toko online sendiri dari CakraWeb, pesanan langganan kafe masuk tiap minggu tanpa terpotong biaya admin marketplace lagi.",
  },
  {
    id: "nadia",
    initials: "NK",
    avatarTone: "dark",
    name: "Nadia Kusuma",
    roleCompany: "Operasional - Klinik Sehat Sentosa",
    quote:
      "Pasien sekarang daftar dan cek jadwal dokter langsung dari HP. Antrean di meja resepsionis pagi hari berkurang jauh dan lebih tertib.",
  },
  {
    id: "hendra",
    initials: "HW",
    avatarTone: "maroon",
    name: "Hendra Wijaya",
    roleCompany: "Direktur - PT NusaLogistik",
    quote:
      "Kalkulator tarif kargo di website baru langsung terhubung ke WhatsApp tim sales. Permintaan penawaran perusahaan naik dua kali lipat.",
  },
  {
    id: "sari",
    initials: "SW",
    avatarTone: "dark",
    name: "Sari Wulandari",
    roleCompany: "Founder - Vira Apparel",
    quote:
      "Waktu rilis koleksi baru yang ramai pengunjung, website tetap lancar dan pembayaran QRIS langsung terkonfirmasi tanpa cek mutasi manual.",
  },
  {
    id: "bagus",
    initials: "BS",
    avatarTone: "maroon",
    name: "Bagus Santoso",
    roleCompany: "Manajer Bisnis - Panca Retail",
    quote:
      "Ratusan agen daerah kini order barang grosir lewat portal sendiri. Tim admin kami hemat belasan jam kerja setiap minggu.",
  },
  {
    id: "dewi",
    initials: "DL",
    avatarTone: "dark",
    name: "Dewi Lestari",
    roleCompany: "Pemilik - Bumi Properti",
    quote:
      "Proses pengerjaannya rapi dan komunikatif. Kami bisa memperbarui foto proyek serta harga unit sendiri dari panel admin yang mudah dipahami.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "lama-pengerjaan",
    question: "Berapa lama proses pembuatan website di CakraWeb?",
    answer:
      "Landing page atau company profile memakan waktu 10 hingga 21 hari kerja. Toko online berkisar 4 hingga 5 minggu, sedangkan aplikasi khusus menyesuaikan fitur yang disepakati.",
  },
  {
    id: "hak-milik-kode",
    question: "Apakah website dan domain menjadi milik kami sepenuhnya?",
    answer:
      "Ya. Setelah pelunasan tahap akhir, seluruh akses domain, panel admin, desain, dan file website diserahkan sepenuhnya atas nama perusahaan Anda.",
  },
  {
    id: "integrasi-lokal",
    question: "Apakah bisa menerima pembayaran QRIS, Virtual Account, dan hitung ongkir?",
    answer:
      "Bisa. Kami menghubungkan toko online Anda dengan QRIS, Virtual Account bank lokal, dompet digital, serta hitung ongkos kirim kurir JNE, J&T, dan SiCepat.",
  },
  {
    id: "sistem-pembayaran",
    question: "Bagaimana sistem pembayaran proyek di CakraWeb?",
    answer:
      "Pembayaran dibagi bertahap: 40% uang muka saat mulai, 30% setelah desain tampilan disetujui, dan 30% pelunasan saat website siap tayang.",
  },
  {
    id: "kelola-mandiri",
    question: "Apakah kami bisa mengubah teks dan produk sendiri setelah selesai?",
    answer:
      "Bisa. Setiap website dilengkapi halaman admin berbahasa Indonesia yang mudah dipakai beserta panduan singkat untuk tim Anda.",
  },
];

export type DigitalProductCategory =
  | "Semua Produk"
  | "Template Website"
  | "Sistem & Aplikasi"
  | "UI Kit & Komponen";

export interface DigitalProductItem {
  id: string;
  name: string;
  category: Exclude<DigitalProductCategory, "Semua Produk">;
  price: string;
  priceNumber: number;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  demoUrl: string;
  includes: string[];
}

export const DIGITAL_PRODUCT_CATEGORIES: DigitalProductCategory[] = [
  "Semua Produk",
  "Template Website",
  "Sistem & Aplikasi",
  "UI Kit & Komponen",
];

export const DIGITAL_PRODUCTS: DigitalProductItem[] = [
  {
    id: "cakrapos",
    name: "CakraPOS — Sistem Kasir & Stok Web",
    category: "Sistem & Aplikasi",
    price: "Rp 490.000",
    priceNumber: 490000,
    summary:
      "Aplikasi kasir berbasis web dengan pencatatan stok otomatis, struk cetak, dan rekap omzet harian.",
    imageUrl:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Tampilan sistem kasir modern CakraPOS di toko ritel",
    demoUrl: "https://demo-pos.cakraweb.id",
    includes: ["Full Source Code", "Panduan Instalasi", "Lisensi Komersial"],
  },
  {
    id: "compro-b2b",
    name: "Template Company Profile Korporasi & B2B",
    category: "Template Website",
    price: "Rp 249.000",
    priceNumber: 249000,
    summary:
      "Desain profil perusahaan elegan dengan galeri portofolio, halaman layanan, dan form penawaran WhatsApp.",
    imageUrl:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Pratinjau website perusahaan modern B2B",
    demoUrl: "https://demo-compro.cakraweb.id",
    includes: ["Full Source Code", "Panduan Instalasi", "Lisensi Komersial"],
  },
  {
    id: "toko-qris",
    name: "Starter Kit Toko Online + Integrasi QRIS",
    category: "Sistem & Aplikasi",
    price: "Rp 390.000",
    priceNumber: 390000,
    summary:
      "Paket toko online mandiri lengkap dengan keranjang belanja, hitung ongkir, dan pembayaran QRIS otomatis.",
    imageUrl:
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Tampilan toko online mandiri siap transaksi QRIS",
    demoUrl: "https://demo-toko.cakraweb.id",
    includes: ["Full Source Code", "Panduan Instalasi", "Lisensi Komersial"],
  },
  {
    id: "antrean-klinik",
    name: "Sistem Reservasi & Antrean Klinik",
    category: "Sistem & Aplikasi",
    price: "Rp 550.000",
    priceNumber: 550000,
    summary:
      "Sistem pendaftaran pasien online, cek kuota jadwal dokter, dan layar monitor antrean resepsionis.",
    imageUrl:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Sistem pendaftaran dan antrean klinik modern",
    demoUrl: "https://demo-klinik.cakraweb.id",
    includes: ["Full Source Code", "Panduan Instalasi", "Lisensi Komersial"],
  },
  {
    id: "landing-konversi",
    name: "Template Landing Page Konversi Tinggi",
    category: "Template Website",
    price: "Rp 179.000",
    priceNumber: 179000,
    summary:
      "Halaman promosi produk atau jasa yang fokus mengarahkan pengunjung ke tombol WhatsApp & formulir.",
    imageUrl:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Desain halaman promosi bisnis dengan konversi tinggi",
    demoUrl: "https://demo-landing.cakraweb.id",
    includes: ["Full Source Code", "Panduan Instalasi", "Lisensi Komersial"],
  },
  {
    id: "uikit-umkm",
    name: "Dashboard Admin & Keuangan UMKM",
    category: "UI Kit & Komponen",
    price: "Rp 450.000",
    priceNumber: 450000,
    summary:
      "Kumpulan komponen antarmuka admin lengkap: tabel transaksi, grafik arus kas, dan manajemen pelanggan.",
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Tampilan grafik keuangan dan dashboard admin UMKM",
    demoUrl: "https://demo-admin.cakraweb.id",
    includes: ["Full Source Code", "Panduan Instalasi", "Lisensi Komersial"],
  },
];

export const FOOTER_COLUMNS = [
  {
    title: "Produk",
    links: [
      { label: "Produk Digital Siap Pakai", href: "/produk-digital" },
      { label: "Jasa Pembuatan Website", href: "/#harga" },
      { label: "Rancang Paket Custom", href: "/custom-pack" },
      { label: "Testimoni Klien", href: "/#testimoni" },
    ],
  },
  {
    title: "Layanan Utama",
    links: [
      { label: "Website Perusahaan", href: "/#harga" },
      { label: "Toko Online QRIS", href: "/produk-digital" },
      { label: "Aplikasi Web Kustom", href: "/custom-pack" },
      { label: "Pertanyaan Umum", href: "/#faq" },
    ],
  },
  {
    title: "Konsultasi",
    links: [
      { label: "Hitung Estimasi Biaya", href: "/custom-pack" },
      { label: "Bandingkan Paket Harga", href: "/#harga" },
      { label: "Ulasan Klien", href: "/#testimoni" },
      { label: "Hubungi via WhatsApp", href: "https://wa.me/6281188804210" },
    ],
  },
];

export const CONSULTANT_TEAM_AVATARS = [
  {
    name: "Arif Rahman — Konsultan Solusi",
    url: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=160&q=80",
  },
  {
    name: "Sinta Dewi — Desainer Produk",
    url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=160&q=80",
  },
  {
    name: "Dimas Putra — Manajer Proyek",
    url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
  },
];
