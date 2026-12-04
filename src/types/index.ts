export type OperatingHoursDay =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export interface OperatingHoursSpecification {
  dayOfWeek: OperatingHoursDay[];
  opens: string;
  closes: string;
}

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
    operatingHoursSchema: OperatingHoursSpecification[];
  };
}
