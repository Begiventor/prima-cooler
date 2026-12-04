import type { SiteConfig } from "@/types";

export const siteConfig = {
  brand: "Prima Cooler",
  domain: null,
  contact: {
    whatsapp: "6285718435169",
    whatsappDisplay: "0857-1843-5169",
    phone: "+6285118435169",
    phoneDisplay: "0851-1843-5169",
    email: "primacoolt@gmail.com",
    address: "[ALAMAT_RESMI]",
    operatingHours: "Setiap Hari 24 Jam",
    operatingHoursSchema: [
      {
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
  },
} satisfies SiteConfig;
