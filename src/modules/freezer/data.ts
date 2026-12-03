import freezerBoxMini from "@/assets/images/freezer/freezer-box-mini.jpg";
import freezerChestCard from "@/assets/images/freezer/freezer-chest-card.jpg";
import freezerChestCta from "@/assets/images/freezer/freezer-chest-cta.jpg";
import freezerShowcase from "@/assets/images/freezer/freezer-showcase.jpg";
import freezerUpright from "@/assets/images/freezer/freezer-upright.jpg";
import type { ServiceItem } from "@/types/services";

type FreezerServiceData = ServiceItem & {
  image: string;
  imageAlt: string;
};

export const freezerServices = [
  {
    slug: "service-freezer-chest",
    title: "Freezer Chest",
    image: freezerChestCard.src,
    imageAlt: "Freezer chest putih dengan tutup terbuka",
    summary:
      "Freezer bertutup atas dengan ruang penyimpanan horizontal untuk berbagai kebutuhan.",
    seoDescription:
      "Layanan pemeriksaan freezer chest untuk kebutuhan rumah tangga maupun usaha. Sampaikan kondisi unit dan keluhannya kepada Prima Cooler melalui WhatsApp.",
    benefits: ["Freezer tidak dingin", "Tutup tidak rapat", "Kompresor mati"],
    whatsappMessage:
      "Halo Prima Cooler, saya ingin konsultasi service freezer chest.",
  },
  {
    slug: "service-freezer-upright",
    title: "Freezer Upright",
    image: freezerUpright.src,
    imageAlt: "Freezer upright berdiri dengan beberapa rak",
    summary: "Freezer dengan bentuk tegak dan ruang penyimpanan bertingkat.",
    seoDescription:
      "Konsultasikan keluhan freezer upright kepada Prima Cooler. Sampaikan kondisi unit untuk membantu tim memahami kebutuhan pemeriksaan.",
    benefits: ["Freezer tidak dingin", "Es menumpuk", "Bunyi berisik"],
    whatsappMessage:
      "Halo Prima Cooler, saya ingin konsultasi service freezer upright.",
  },
  {
    slug: "service-freezer-showcase",
    title: "Freezer Showcase",
    image: freezerShowcase.src,
    imageAlt:
      "Freezer showcase pintu kaca dengan pencahayaan untuk display produk",
    summary:
      "Freezer display dengan panel transparan untuk melihat produk di dalamnya.",
    seoDescription:
      "Layanan konsultasi freezer showcase untuk kebutuhan display produk. Hubungi Prima Cooler dan jelaskan keluhan unit melalui WhatsApp.",
    benefits: ["Freezer tidak dingin", "Pintu tidak rapat", "Kompresor mati"],
    whatsappMessage:
      "Halo Prima Cooler, saya ingin konsultasi service freezer showcase.",
  },
  {
    slug: "service-freezer-box-mini",
    title: "Freezer Box Mini",
    image: freezerBoxMini.src,
    imageAlt: "Freezer box mini berwarna putih berukuran ringkas",
    summary:
      "Freezer berukuran ringkas untuk kebutuhan penyimpanan dengan ruang terbatas.",
    seoDescription:
      "Konsultasikan masalah freezer box mini kepada Prima Cooler. Sampaikan gejala unit untuk mendapatkan arahan pemeriksaan lebih lanjut.",
    benefits: ["Freezer tidak dingin", "Air menetes", "Kompresor mati"],
    whatsappMessage:
      "Halo Prima Cooler, saya ingin konsultasi service freezer box mini.",
  },
] as const satisfies readonly FreezerServiceData[];

export type FreezerService = (typeof freezerServices)[number];
export type FreezerSlug = FreezerService["slug"];

export const freezerCallToActionImage = {
  src: freezerChestCta.src,
  alt: "Freezer chest putih dengan tutup terbuka",
} as const;

export const freezerComplaints = [
  {
    slug: "tidak-dingin",
    title: "Freezer Tidak Dingin",
    description: "Unit belum mencapai suhu beku yang dibutuhkan.",
    icon: "snowflake",
    tone: "red",
  },
  {
    slug: "es-menumpuk",
    title: "Es Menumpuk (Frost)",
    description: "Lapisan es menebal pada bagian dalam freezer.",
    icon: "ice",
    tone: "purple",
  },
  {
    slug: "bunyi-berisik",
    title: "Bunyi Berisik",
    description: "Terdengar suara tidak biasa saat unit beroperasi.",
    icon: "sound",
    tone: "orange",
  },
  {
    slug: "air-menetes",
    title: "Air Bocor di Bawah",
    description: "Terlihat air menggenang atau menetes di sekitar unit.",
    icon: "drop",
    tone: "blue",
  },
  {
    slug: "pintu-tidak-rapat",
    title: "Pintu Tidak Rapat",
    description: "Pintu atau tutup freezer tidak menutup dengan rapat.",
    icon: "door",
    tone: "green",
  },
  {
    slug: "kompresor-mati",
    title: "Kompresor Mati",
    description: "Kompresor tidak terdengar atau tidak beroperasi.",
    icon: "compressor",
    tone: "yellow",
  },
] as const;

export const freezerSteps = [
  {
    title: "Hubungi Kami",
    description: "Sampaikan kebutuhan melalui WhatsApp.",
  },
  {
    title: "Konsultasi",
    description: "Ceritakan jenis unit dan keluhannya.",
  },
  {
    title: "Teknisi Datang",
    description: "Atur kunjungan setelah waktu dikonfirmasi.",
  },
  {
    title: "Pemeriksaan",
    description: "Kondisi unit diperiksa sebelum tindak lanjut.",
  },
  {
    title: "Tindak Lanjut",
    description: "Langkah berikutnya dibicarakan bersama.",
  },
] as const;
