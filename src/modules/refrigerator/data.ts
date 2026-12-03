export const refrigeratorTypes = [
  {
    slug: "satu-pintu",
    title: "Kulkas 1 Pintu",
    image: "/images/kulkas/kulkas-1-pintu.jpg",
    description:
      "Perbaikan model standar dan tipe lama untuk kebutuhan rumah tangga.",
    benefits: ["Tidak Dingin", "Es Menumpuk"],
    imageAlt: "Kulkas satu pintu berwarna putih di dapur modern",
  },
  {
    slug: "dua-pintu",
    title: "Kulkas 2 Pintu",
    image: "/images/kulkas/kulkas-2-pintu.jpg",
    description:
      "Layanan perbaikan sistem No-Frost dan fan motor kulkas 2 pintu.",
    benefits: ["Bunyi Tidak Normal", "Timer Rusak"],
    imageAlt: "Kulkas dua pintu berwarna perak dengan dispenser air",
  },
  {
    slug: "side-by-side",
    title: "Side by Side",
    image: "/images/kulkas/kulkas-side-by-side.jpg",
    description: "Penanganan khusus untuk kulkas premium berkapasitas besar.",
    benefits: ["Ice Maker Mati", "Error Digital Panel"],
    imageAlt: "Kulkas side by side terpasang di dapur modern",
  },
  {
    slug: "inverter",
    title: "Kulkas Inverter",
    image: "/images/kulkas/kulkas-inverter.jpg",
    description:
      "Teknisi ahli modul PCB dan kompresor inverter yang hemat energi.",
    benefits: ["Kerusakan PCB", "Sensor Bermasalah"],
    imageAlt: "Bagian dalam kulkas inverter modern",
  },
] as const;

export const refrigeratorComplaints = [
  {
    slug: "tidak-dingin",
    title: "Tidak Dingin",
    description: "Kebocoran freon atau kerusakan kompresor.",
    icon: "snowflake",
    tone: "red",
  },
  {
    slug: "bunyi-berisik",
    title: "Bunyi Berisik",
    description: "Kipas tersumbat atau ada masalah pada kompresor.",
    icon: "sound",
    tone: "orange",
  },
  {
    slug: "air-menetes",
    title: "Air Menetes",
    description: "Saluran drainase tersumbat kotoran.",
    icon: "drop",
    tone: "blue",
  },
  {
    slug: "es-menumpuk",
    title: "Es Menumpuk",
    description: "Defrost heater atau sensor bermasalah.",
    icon: "ice",
    tone: "purple",
  },
  {
    slug: "mati-total",
    title: "Mati Total",
    description: "Termostat atau kabel power putus.",
    icon: "bulb",
    tone: "yellow",
  },
  {
    slug: "bau-tidak-sedap",
    title: "Bau Tidak Sedap",
    description: "Sirkulasi udara dan filter perlu diperiksa.",
    icon: "wind",
    tone: "green",
  },
] as const;

export const bookingComplaints = [
  {
    slug: "tidak-dingin",
    title: "Tidak dingin",
  },
  {
    slug: "bunyi-berisik",
    title: "Bunyi berisik",
  },
  {
    slug: "air-menetes",
    title: "Air menetes",
  },
  {
    slug: "es-menumpuk",
    title: "Es menumpuk",
  },
  {
    slug: "mati-total",
    title: "Mati total",
  },
  {
    slug: "lainnya",
    title: "Keluhan lainnya",
  },
] as const;

export const serviceSteps = [
  {
    title: "Hubungi Kami",
    description: "Chat WhatsApp atau telepon untuk booking.",
  },
  {
    title: "Jadwalkan",
    description: "Atur waktu kedatangan teknisi ke rumah.",
  },
  {
    title: "Teknisi Datang",
    description: "Teknisi tiba dan melakukan diagnosa unit.",
  },
  {
    title: "Perbaikan",
    description: "Proses service dilakukan secara transparan.",
  },
  {
    title: "Selesai",
    description: "Unit kembali normal dan bergaransi resmi.",
  },
] as const;

export const testimonials = [
  {
    quote:
      "Kulkas inverter saya mati total, panggil Prima Cooler teknisinya langsung paham. Ganti modul asli dan sekarang dingin lagi. Mantap!",
    name: "Rian Hidayat",
    location: "Jakarta Selatan",
    avatar: "/images/kulkas/avatar-rian.png",
  },
  {
    quote:
      "Service kulkas 2 pintu paling sat-set. Pagi telepon, siang datang, sore sudah bisa buat es batu lagi. Biayanya juga transparan.",
    name: "Dewi Sartika",
    location: "Tangerang Selatan",
    avatar: "/images/kulkas/avatar-dewi.png",
  },
  {
    quote:
      "Sangat direkomendasikan untuk service kulkas side-by-side. Teknisi sangat profesional, peralatan lengkap, dan jujur soal harga.",
    name: "Bambang S.",
    location: "Depok",
    avatar: "/images/kulkas/avatar-bambang.png",
  },
] as const;

export const approvedServiceBenefits = [
  "Teknisi Bersertifikat",
  "Garansi Service",
  "Sparepart Original",
  "Datang Cepat",
] as const;
