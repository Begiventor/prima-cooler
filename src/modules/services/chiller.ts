import cakeDisplay from "@/assets/chiller/cake-display.png";
import counter from "@/assets/chiller/counter.png";
import undercounter from "@/assets/chiller/undercounter.png";
import wine from "@/assets/chiller/wine.png";
import type { ServiceItem } from "@/types/services";

export interface ChillerService extends ServiceItem {
  image: string;
  imageAlt: string;
  highlights: readonly string[];
  detail: string;
}

export interface ChillerIssue {
  title: string;
  description: string;
}

export const chillerServices = [
  {
    slug: "undercounter-chiller",
    title: "Under Counter Chiller",
    summary: "Chiller bawah meja untuk kebutuhan penyimpanan di area kerja.",
    seoDescription:
      "Informasi layanan perbaikan under counter chiller. Konsultasikan kondisi unit dan keluhan kepada Prima Cooler.",
    image: undercounter.src,
    imageAlt: "Under counter chiller di area dapur usaha",
    highlights: ["Penyimpanan bawah meja", "Untuk area kerja dapur"],
    detail:
      "Under counter chiller menggabungkan area kerja dan penyimpanan dingin dalam satu unit. Ceritakan gejala yang muncul agar kebutuhan pemeriksaan dapat dipahami sebelum konsultasi.",
    benefits: [
      "Jelaskan kondisi unit sebelum konsultasi",
      "Sampaikan perubahan suhu atau suara yang terdengar",
      "Siapkan informasi merek dan model jika tersedia",
    ],
    whatsappMessage:
      "Halo Prima Cooler, saya ingin konsultasi mengenai layanan Under Counter Chiller.",
  },
  {
    slug: "chiller-counter",
    title: "Chiller Counter",
    summary: "Chiller counter untuk penyimpanan bahan dan kebutuhan komersial.",
    seoDescription:
      "Konsultasikan perbaikan chiller counter untuk kebutuhan usaha. Sampaikan keluhan unit kepada Prima Cooler.",
    image: counter.src,
    imageAlt: "Chiller counter stainless di area komersial",
    highlights: ["Permukaan kerja dan penyimpanan", "Unit pendingin komersial"],
    detail:
      "Chiller counter digunakan untuk menyimpan bahan dalam jangkauan area kerja. Pemeriksaan dapat diawali dengan informasi suhu, kondisi kompresor, dan kapan keluhan mulai terjadi.",
    benefits: [
      "Informasikan kondisi suhu penyimpanan",
      "Ceritakan bunyi atau perubahan kinerja unit",
      "Lampirkan foto unit saat menghubungi",
    ],
    whatsappMessage:
      "Halo Prima Cooler, saya ingin konsultasi mengenai layanan Chiller Counter.",
  },
  {
    slug: "wine-chiller",
    title: "Wine Chiller",
    summary:
      "Pendingin khusus untuk penyimpanan minuman dalam kondisi terjaga.",
    seoDescription:
      "Konsultasikan pemeriksaan wine chiller dan sampaikan keluhan unit kepada Prima Cooler.",
    image: wine.src,
    imageAlt: "Wine chiller dengan pintu kaca dan rak penyimpanan",
    highlights: ["Pintu kaca dan rak penyimpanan", "Untuk penyimpanan minuman"],
    detail:
      "Wine chiller memiliki ruang penyimpanan tertutup yang dirancang untuk minuman. Jika suhu berubah atau unit mengeluarkan suara tidak biasa, catat gejala dan kondisi saat keluhan terjadi.",
    benefits: [
      "Sampaikan perubahan suhu yang terlihat",
      "Ceritakan kondisi pintu dan karet seal",
      "Siapkan merek dan model unit jika tersedia",
    ],
    whatsappMessage:
      "Halo Prima Cooler, saya ingin konsultasi mengenai layanan Wine Chiller.",
  },
  {
    slug: "cake-display-chiller",
    title: "Cake Display Chiller",
    summary: "Showcase pendingin untuk menampilkan kue dan produk dessert.",
    seoDescription:
      "Konsultasikan perbaikan cake display chiller atau showcase kue bersama Prima Cooler.",
    image: cakeDisplay.src,
    imageAlt: "Cake display chiller untuk memajang kue dan dessert",
    highlights: ["Showcase dengan kaca", "Untuk kue dan dessert"],
    detail:
      "Cake display chiller menjaga produk tetap terlihat melalui panel kaca sekaligus menyimpannya dalam ruang pendingin. Sampaikan kondisi suhu dan bagian unit yang mengalami masalah saat berkonsultasi.",
    benefits: [
      "Ceritakan perubahan suhu pada showcase",
      "Informasikan jika ada embun atau air menetes",
      "Sertakan foto unit untuk membantu identifikasi awal",
    ],
    whatsappMessage:
      "Halo Prima Cooler, saya ingin konsultasi mengenai layanan Cake Display Chiller.",
  },
] as const satisfies readonly ChillerService[];

export const chillerIssues = [
  {
    title: "Suhu Tidak Dingin",
    description: "Kondisi pendinginan terasa tidak optimal atau suhu naik.",
  },
  {
    title: "Kompresor Berisik",
    description: "Kompresor mengeluarkan bunyi tidak biasa saat beroperasi.",
  },
  {
    title: "Es atau Embun Menumpuk",
    description: "Terlihat es atau embun berlebih pada bagian unit.",
  },
  {
    title: "Pintu Tidak Rapat",
    description: "Pintu atau karet seal tidak menutup dengan sempurna.",
  },
  {
    title: "Air Menetes di Bawah",
    description: "Air menetes atau menggenang di bawah unit.",
  },
  {
    title: "Kipas Evaporator Mati",
    description: "Kipas evaporator tidak berputar atau berhenti bekerja.",
  },
] as const satisfies readonly ChillerIssue[];

export function getChillerService(slug: string): ChillerService | undefined {
  return chillerServices.find((service) => service.slug === slug);
}
