import type { Metadata } from "next";
import { ContactPage } from "@/components/sections/contact-page";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { siteConfig } from "@/lib/config";
import {
  createBreadcrumbJsonLd,
  createPageMetadata,
  isConfiguredBusinessValue,
  serializeJsonLd,
} from "@/lib/seo";
import { contactPageContent } from "@/modules/contact/content";

export const metadata: Metadata = createPageMetadata({
  title: contactPageContent.seo.title,
  description: contactPageContent.seo.description,
  canonicalPath: "/kontak-kami",
  keywords: contactPageContent.seo.keywords,
});

function createContactJsonLd(): Record<string, unknown> {
  const contact = siteConfig.contact;

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.brand,
    ...(siteConfig.domain ? { url: siteConfig.domain } : {}),
    ...(isConfiguredBusinessValue(contact.whatsapp)
      ? { telephone: `+${contact.whatsapp}` }
      : {}),
    ...(isConfiguredBusinessValue(contact.email)
      ? { email: contact.email }
      : {}),
    ...(isConfiguredBusinessValue(contact.operatingHoursSchema)
      ? { openingHours: contact.operatingHoursSchema }
      : {}),
    areaServed: contactPageContent.coverage.map((name) => ({
      "@type": "City",
      name,
    })),
  };
}

function createServicesJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": contactPageContent.equipment.map((equipment) => ({
      "@type": "Service",
      name: equipment.title,
      description: equipment.description,
      provider: {
        "@type": "Organization",
        name: siteConfig.brand,
      },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Jabodetabek",
      },
    })),
  };
}

export default function ContactUsPage() {
  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Kontak Kami", path: "/kontak-kami" },
  ]);

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(createContactJsonLd()),
        }}
        type="application/ld+json"
      />
      <script
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(createServicesJsonLd()),
        }}
        type="application/ld+json"
      />
      <script
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
        type="application/ld+json"
      />
      <Header activePage="kontak" />
      <ContactPage />
      <Footer />
    </>
  );
}
