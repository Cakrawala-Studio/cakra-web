const whatsappNumber = (process.env.NEXT_PUBLIC_WA_NUMBER ?? "").replace(/\D/g, "");
const whatsappMessage =
  "Halo Cakrawala Studio, saya ingin konsultasi gratis untuk website usaha saya.";

export const site = {
  brand: "Cakrawala Studio",
  navigation: [
    { label: "Layanan", href: "#layanan" },
    { label: "Proyek", href: "#proyek" },
    { label: "Cara kerja", href: "#cara-kerja" },
    { label: "Kontak", href: "#kontak" },
  ],
  navigationLabel: "Navigasi utama",
  headerContactLabel: "Kontak",
  hero: {
    eyebrow: "Website untuk usaha lokal",
    title: "Usahamu sudah ada. Biar makin terlihat.",
    description:
      "Bikin calon pelanggan lebih mudah menemukan usaha, melihat yang kamu tawarkan, dan langsung menghubungimu.",
    audienceNote: "Untuk kafe, toko, salon, bengkel, dan usaha lokal lainnya.",
    primaryAction: "Konsultasi gratis",
    secondaryAction: "Lihat contoh proyek",
    illustrationLabel: "Ilustrasi matahari terbit di garis cakrawala",
    illustrationCaption: "Pelan-pelan, makin terlihat.",
  },
  services: {
    eyebrow: "Yang bisa kami bantu",
    title: "Semua yang dibutuhkan usahamu untuk tampil online.",
    description:
      "Sederhana buat dikelola, nyaman dilihat, dan dirancang sesuai kebutuhan usaha sehari-hari.",
    items: [
      {
        number: "01",
        title: "Website profil usaha",
        description:
          "Ceritakan usahamu, jam buka, lokasi, dan cara menghubungi dalam satu tempat.",
      },
      {
        number: "02",
        title: "Menu dan katalog online",
        description:
          "Tampilkan menu, layanan, atau produk supaya pelanggan tahu sebelum datang.",
      },
      {
        number: "03",
        title: "Pesan lewat WhatsApp",
        description:
          "Buat pelanggan bisa bertanya atau memesan langsung dari halaman website.",
      },
      {
        number: "04",
        title: "Tampil di Google",
        description:
          "Bantu orang sekitar menemukan informasi penting tentang usahamu secara online.",
      },
    ],
  },
  projects: {
    eyebrow: "Pilihan karya",
    title: "Contoh website yang terasa seperti usahanya.",
    description:
      "Tiga konsep untuk menunjukkan bagaimana karakter usaha bisa hadir di layar.",
    conceptLabel: "Proyek konsep",
    items: [
      {
        name: "Kafe Senja",
        category: "Kafe · Menu & reservasi",
        previewKicker: "Kopi, obrolan, dan sore",
        previewTitle: "Temukan tempat pulangmu.",
        previewAction: "Lihat menu",
        theme: "cafe",
        ariaLabel: "Mockup website konsep untuk Kafe Senja",
      },
      {
        name: "Salon Aurora",
        category: "Salon · Perawatan & booking",
        previewKicker: "Ruang untuk dirimu",
        previewTitle: "Waktunya merasa lebih baik.",
        previewAction: "Booking jadwal",
        theme: "salon",
        ariaLabel: "Mockup website konsep untuk Salon Aurora",
      },
      {
        name: "Bengkel Jaya Motor",
        category: "Bengkel · Servis & lokasi",
        previewKicker: "Siap jalan lagi",
        previewTitle: "Servis beres, hati tenang.",
        previewAction: "Hubungi bengkel",
        theme: "garage",
        ariaLabel: "Mockup website konsep untuk Bengkel Jaya Motor",
      },
    ],
  },
  process: {
    eyebrow: "Gampang dan transparan",
    title: "Dari ide sampai tayang, kita kerjakan bareng.",
    steps: [
      {
        number: "01",
        title: "Ngobrol dulu",
        description:
          "Cerita tentang usahamu, pelanggan, dan apa yang ingin dicapai.",
      },
      {
        number: "02",
        title: "Rancangan",
        description:
          "Kami susun isi dan tampilan halaman, lalu minta masukan darimu.",
      },
      {
        number: "03",
        title: "Pembuatan",
        description:
          "Website dibangun untuk ponsel dan komputer, lalu kamu cek bersama kami.",
      },
      {
        number: "04",
        title: "Tayang",
        description:
          "Setelah disetujui, website siap dibagikan ke pelangganmu.",
      },
    ],
  },
  contact: {
    eyebrow: "Mulai dari obrolan",
    title: "Punya usaha yang ingin lebih dikenal?",
    description:
      "Ceritakan kebutuhanmu. Kita cari cara paling pas untuk mulai, tanpa biaya konsultasi.",
    action: "Chat lewat WhatsApp",
    note: "Santai saja, belum harus langsung memutuskan.",
  },
  footer: {
    tagline: "Bantu usaha lokal terlihat lebih luas.",
    copyright: "Hak cipta dilindungi.",
  },
  whatsappNumber,
  whatsappMessage,
  whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
} as const;
