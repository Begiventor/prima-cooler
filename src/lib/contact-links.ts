import { siteConfig } from "@/lib/config";

export function createPhoneUrl(): string {
  return `tel:${siteConfig.contact.phone}`;
}

export function createWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function createGmailComposeUrl(subject: string, body: string): string {
  const { email } = siteConfig.contact;

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
