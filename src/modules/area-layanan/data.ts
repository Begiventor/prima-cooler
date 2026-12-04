import type { ServiceAreaName } from "@/types/area-layanan";

export const serviceAreas: readonly ServiceAreaName[] = [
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
];

export function createAreaAvailabilityMessage(): string {
  return "Halo Prima Cooler, saya ingin mengecek ketersediaan teknisi di area saya.";
}
