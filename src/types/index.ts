export interface SiteConfig {
  brand: string;
  domain: string | null;
  contact: {
    whatsapp: string;
    email: string;
    address: string;
    operatingHours: string;
  };
}
