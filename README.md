# Cakrawala Studio

Landing page satu halaman untuk jasa pembuatan website usaha lokal. Dibangun dengan Next.js App Router, TypeScript, Tailwind CSS, dan `next/font`.

## Struktur proyek

```text
app/
  globals.css
  icon.svg
  layout.tsx
  page.tsx
src/
  components/
    Contact.tsx
    Footer.tsx
    Header.tsx
    Hero.tsx
    Process.tsx
    Projects.tsx
    Services.tsx
  data/
    site.ts
.env.example
```

## Menjalankan secara lokal

Gunakan Node.js versi 20.9 atau lebih baru.

```bash
npm install
```

Salin `.env.example` menjadi `.env.local`, lalu ganti nilainya dengan nomor WhatsApp aktif dalam format internasional tanpa tanda `+` atau spasi. Contoh Indonesia: `6281234567890`.

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000). Untuk memeriksa versi produksi, jalankan `npm run build`, kemudian `npm run start`.

Semua copy, navigasi, layanan, proyek, dan konfigurasi pesan WhatsApp ada di `src/data/site.ts`. Nilai nomor dibaca dari `NEXT_PUBLIC_WA_NUMBER`.

## Deploy ke Vercel

1. Push proyek ke repository GitHub, GitLab, atau Bitbucket.
2. Impor repository dari dashboard Vercel dan gunakan pengaturan Next.js yang terdeteksi otomatis.
3. Tambahkan `NEXT_PUBLIC_WA_NUMBER` di **Project Settings → Environment Variables** untuk environment yang digunakan.
4. Deploy, lalu cek tautan WhatsApp pada preview deployment. Deploy ulang setelah mengubah environment variable.
5. Untuk domain `.web.id`, tambahkan domain dari **Settings → Domains** di Vercel. Ikuti record DNS yang ditampilkan Vercel pada panel DNS registrar tempat domain dibeli. Setelah DNS terverifikasi, jadikan domain tersebut domain utama bila diinginkan.
