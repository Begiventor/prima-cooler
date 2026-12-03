export interface HomeService {
  title: string;
  description: string;
  image: "kulkas" | "freezer" | "chiller";
  message: string;
}

export const homeContent = {
  copyrightYear: 2026,
  seo: {
    title: "Jasa Service Kulkas Profesional Jabodetabek",
    description:
      "Service kulkas, freezer, dan chiller di Jabodetabek. Teknisi berpengalaman, diagnosa jelas, garansi layanan, dan konsultasi cepat melalui WhatsApp Prima Cooler.",
    keywords: [
      "service kulkas Jabodetabek",
      "service freezer",
      "service chiller",
    ],
  },
  hero: {
    eyebrow: "Jasa Service Peralatan Pendingin",
    title: "Jasa Service Kulkas, Freezer & Chiller Profesional",
    description:
      "Teknisi berpengalaman siap membantu perbaikan peralatan pendingin rumah tangga maupun komersial di seluruh Jabodetabek.",
  },
  services: {
    eyebrow: "Layanan Kami",
    title: "Perbaikan untuk Semua Kebutuhan Pendinginan",
    description:
      "Diagnosa tepat, penanganan rapi, dan hasil yang dapat Anda percaya.",
  },
  advantages: {
    eyebrow: "MENGAPA MEMILIH KAMI",
    title: "Keunggulan Prima Cooler",
  },
  process: {
    title: "Proses Layanan yang Mudah",
  },
  serviceArea: {
    eyebrow: "AREA LAYANAN KAMI",
    title: "Kami Melayani Area Jabodetabek & Sekitarnya",
    description:
      "Jangkauan luas, teknisi terdekat Prima Cooler akan segera meluncur ke lokasi Anda",
  },
  testimonials: {
    title: "Apa Kata Pelanggan Kami",
    subtitle: "Pengalaman pelanggan Prima Cooler dalam layanan service",
    ratingDescription: "pelanggan",
    ratingPrefix: "Rating dari",
    cta: "Konsultasi via WhatsApp",
    rating: {
      score: "4.9",
      reviewCount: "500+",
      source: "Google",
    },
  },
  statistics: {
    title: "Kepercayaan Pelanggan",
  },
  brands: {
    title: "Merek yang Kami Layani",
  },
  why: {
    title: "Kenapa Harus Prima Cooler?",
    ctaTitle: "Butuh Bantuan Service Sekarang?",
    ctaDescription:
      "Jangan biarkan peralatan pendingin Anda rusak lebih lanjut. Hubungi teknisi Prima Cooler sekarang juga.",
    ctaButton: "Konsultasi via WhatsApp",
    technicianCaptionTop: "Sparepart Original",
    technicianCaptionBottom: "& Berkualitas Tinggi",
  },
  footer: {
    description:
      "Jasa service kulkas, freezer, dan chiller untuk kebutuhan rumah tangga dan komersial di Jabodetabek.",
  },
} as const;

export const services: readonly HomeService[] = [
  {
    title: "Service Kulkas",
    description:
      "Atasi tidak dingin, bocor, bunyi berlebih, dan masalah unit kulkas lainnya.",
    image: "kulkas",
    message: "Halo Prima Cooler, saya ingin konsultasi service kulkas.",
  },
  {
    title: "Service Freezer",
    description:
      "Penanganan untuk freezer rumah tangga dan komersial agar kembali optimal.",
    image: "freezer",
    message: "Halo Prima Cooler, saya ingin konsultasi service freezer.",
  },
  {
    title: "Service Chiller",
    description:
      "Perawatan dan perbaikan chiller display, cafe, restoran, dan usaha Anda.",
    image: "chiller",
    message: "Halo Prima Cooler, saya ingin konsultasi service chiller.",
  },
] as const;

export const advantages = [
  {
    title: "Teknisi Ahli",
    description:
      "Teknisi berpengalaman dan tersertifikasi di bidang pendinginan.",
  },
  {
    title: "Layanan Cepat",
    description: "Respon cepat dan jadwal servis yang mudah disesuaikan.",
  },
  {
    title: "Garansi Layanan",
    description:
      "Setiap perbaikan dan penggantian sparepart dilengkapi garansi resmi.",
  },
  {
    title: "Sparepart Original",
    description: "Kami menggunakan sparepart original yang bersertifikat.",
  },
  {
    title: "Harga Transparan",
    description: "Informasi biaya diberikan sebelum pekerjaan dilakukan.",
  },
] as const;

export const processSteps = [
  "Hubungi kami",
  "Diagnosa masalah",
  "Konfirmasi penawaran",
  "Perbaikan di lokasi",
  "Selesai & garansi",
] as const;

export const areas = [
  "Jakarta Pusat",
  "Jakarta Selatan",
  "Jakarta Timur",
  "Jakarta Barat",
  "Jakarta Utara",
  "Bekasi",
  "Depok",
  "Tangerang",
  "Bogor",
  "Dan Sekitarnya",
] as const;

export const testimonials = [
  {
    name: "Budi Santoso",
    quote:
      "Teknisinya ramah dan cepat datang. Kulkas saya langsung normal kembali. Harganya sesuai.",
  },
  {
    name: "Siva Martina",
    quote:
      "Pelayanan sangat memuaskan. Proses diagnosa jelas dan hasilnya rapi.",
  },
  {
    name: "Andi Pratama",
    quote: "Respon WhatsApp cepat, garansinya jelas. Sangat direkomendasikan.",
  },
] as const;

export const statistics = [
  { value: "1.500+", label: "pelanggan puas" },
  { value: "2.500+", label: "perbaikan selesai" },
  { value: null, label: "jam operasional" },
  { value: "100%", label: "garansi layanan" },
] as const;

export const brands = [
  "samsung",
  "lg",
  "sharp",
  "panasonic",
  "electrolux",
  "polytron",
  "toshiba",
  "sanken",
  "hitachi",
  "modena",
  "beko",
  "gea",
] as const;

export const whyReasons = [
  "Teknisi Profesional",
  "Layanan Cepat",
  "Garansi Jelas",
  "Harga Transparan",
] as const;

export const heroTrust = [
  "Teknisi berpengalaman",
  "Respon WhatsApp cepat",
  "Garansi layanan",
  "Harga transparan",
] as const;
