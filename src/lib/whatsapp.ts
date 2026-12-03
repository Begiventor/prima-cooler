import { siteConfig } from "@/lib/config";

export function getWhatsAppDisplayNumber(): string | null {
  const configuredNumber = siteConfig.contact.whatsapp.trim();
  if (/^\[.*\]$/.test(configuredNumber)) {
    return null;
  }

  const phoneNumber = configuredNumber.replace(/\D/g, "");
  if (!/^\d{8,15}$/.test(phoneNumber)) {
    return null;
  }

  if (phoneNumber.startsWith("62")) {
    const nationalNumber = phoneNumber.slice(2);
    if (nationalNumber.length === 11) {
      return `+62 ${nationalNumber.slice(0, 3)}-${nationalNumber.slice(3, 7)}-${nationalNumber.slice(7)}`;
    }

    return `+62 ${nationalNumber}`;
  }

  return `+${phoneNumber}`;
}

export function createWhatsAppUrl(message: string): string | null {
  const configuredNumber = siteConfig.contact.whatsapp.trim();
  if (/^\[.*\]$/.test(configuredNumber)) {
    return null;
  }

  const phoneNumber = configuredNumber.replace(/\D/g, "");

  if (!/^\d{8,15}$/.test(phoneNumber)) {
    return null;
  }

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
