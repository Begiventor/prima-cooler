export const contactPageContent = {
  seo: {
    title: "Kontak Service Kulkas Jabodetabek | Prima Cooler",
    description:
      "Hubungi Prima Cooler untuk konsultasi service kulkas, freezer, chiller, atau showcase di Jabodetabek melalui WhatsApp dan Gmail.",
    keywords: [
      "kontak service kulkas",
      "service freezer Jabodetabek",
      "jasa service chiller",
      "service showcase",
    ],
  },
  hero: {
    eyebrow: "Kontak kami",
    title: "Ada kendala pendingin? Mari kami bantu.",
    description:
      "Konsultasikan kebutuhan service kulkas, freezer, chiller, atau showcase Anda langsung dengan tim Prima Cooler.",
    trustPoints: [
      "Teknisi berpengalaman",
      "Harga transparan",
      "Layanan bergaransi",
    ],
  },
  equipment: [
    {
      name: "Kulkas",
      title: "Service Kulkas",
      description: "1 pintu, 2 pintu, side by side",
    },
    {
      name: "Freezer",
      title: "Service Freezer",
      description: "Chest, upright, dan freezer box",
    },
    {
      name: "Chiller",
      title: "Service Chiller",
      description: "Chiller komersial dan display",
    },
    {
      name: "Showcase",
      title: "Service Showcase",
      description: "Pendingin minuman dan display",
    },
  ],
  coverage: ["Jakarta", "Bogor", "Depok", "Tangerang", "Bekasi"],
  consultationSteps: [
    {
      number: "01",
      title: "Kirim keluhan & foto unit",
      description:
        "Ceritakan kendala yang dialami dan kirim foto unit agar kami dapat memahami kondisinya.",
    },
    {
      number: "02",
      title: "Konsultasikan kondisi & area",
      description:
        "Tim kami membantu mengecek kebutuhan penanganan serta kesesuaian area layanan Anda.",
    },
    {
      number: "03",
      title: "Atur jadwal teknisi",
      description:
        "Setelah detail disepakati, kami mengatur jadwal kunjungan teknisi ke lokasi Anda.",
    },
  ],
} as const;

export function createEquipmentConsultationMessage(equipment: string): string {
  return `Halo Prima Cooler, saya ingin konsultasi mengenai service ${equipment}. Keluhan unit saya:`;
}

export function createAreaConsultationMessage(): string {
  return "Halo Prima Cooler, saya ingin menanyakan cakupan area layanan untuk lokasi saya.";
}

export function createEmailConsultationContent(): {
  subject: string;
  body: string;
} {
  return {
    subject: "Konsultasi layanan Prima Cooler",
    body: "Halo Prima Cooler,\n\nSaya ingin berkonsultasi mengenai kebutuhan service pendingin saya.\n\nJenis unit:\nKeluhan:\nLokasi:\n\nTerima kasih.",
  };
}
