# Prima Cooler

Fondasi website company profile Prima Cooler menggunakan Next.js App Router,
TypeScript strict, dan Tailwind CSS.

## Menjalankan proyek

```bash
npm install
npm run dev
```

Perintah validasi yang tersedia:

```bash
npm run typecheck
npm run lint
npm run test
npm run format:check
npm run build
```

Jalankan tes komponen tertentu dengan:

```bash
npm run test -- src/tests/components/service-order-dialog.test.tsx
```

## Struktur sumber

```text
src/
├── app/                 # Routing, layouts, metadata, dan route handlers
│   └── (public)/        # Halaman publik; route group tidak tampil pada URL
│       └── kulkas/      # Landing page service kulkas di /kulkas
├── assets/              # Aset sumber yang diimpor oleh kode
├── components/
│   ├── sections/        # Komponen per bagian halaman
│   ├── shared/          # Komponen lintas halaman
│   └── ui/              # Primitive UI yang dapat digunakan ulang
├── lib/                 # Config, helper, konstanta, dan metadata
├── modules/             # Data dan logika berdasarkan domain bisnis
├── tests/               # Lokasi tes komponen dan helper
└── types/               # Kontrak data lintas modul
```

Letakkan file publik yang dilayani langsung oleh URL (misalnya gambar halaman)
di `public/`. Gunakan `src/assets/` untuk aset sumber yang diimpor oleh kode.
Route detail layanan dapat ditambahkan di `src/app/(public)/layanan/[slug]/`.

## Data resmi

Data kontak terpusat di `src/lib/config.ts`. Nomor WhatsApp resmi sudah
dikonfirmasi dan disimpan dalam format internasional; ganti placeholder email,
alamat, dan jam operasional hanya dengan nilai resmi. `domain` sengaja bernilai
`null` sampai domain produksi dikonfirmasi; canonical URL tidak akan dibuat
sebelum domain tersebut tersedia.
Data kontak terpusat di `src/lib/config.ts`. Nomor WhatsApp dan email yang
tercantum sudah dikonfirmasi; alamat dan jam operasional tetap berupa
placeholder sampai tersedia data resmi. `domain` sengaja bernilai `null`
sampai domain produksi dikonfirmasi; canonical URL tidak akan dibuat sebelum
domain tersebut tersedia.

Warna antarmuka didefinisikan sebagai token Tailwind di
`src/app/globals.css`. Data layanan baru harus mengikuti tipe
`ServiceItem` di `src/types/services.ts`.
