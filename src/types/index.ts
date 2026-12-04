export interface SiteConfig {
  brand: string;
  domain: string | null;
  contact: {
    whatsapp: string;
    whatsappDisplay: string;
    phone: string;
    phoneDisplay: string;
    email: string;
    address: string;
    operatingHours: string;
    operatingHoursSchema: string;
  };
}
