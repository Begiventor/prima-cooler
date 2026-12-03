import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Advantages } from "@/components/sections/advantages";
import { Process } from "@/components/sections/process";
import { ServiceArea } from "@/components/sections/service-area";
import { Testimonials } from "@/components/sections/testimonials";
import { Statistics } from "@/components/sections/statistics";
import { Brands } from "@/components/sections/brands";
import { WhyCta } from "@/components/sections/why-cta";
import { Footer } from "@/components/sections/footer";
import { FloatingWhatsapp } from "@/components/sections/floating-whatsapp";
import { siteConfig } from "@/lib/config";
import { areas, homeContent } from "@/modules/home/content";

export const instant = true;

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.brand,
    description: homeContent.seo.description,
    telephone: `+${siteConfig.contact.whatsapp}`,
    email: siteConfig.contact.email,
    openingHours: siteConfig.contact.operatingHoursSchema,
    areaServed: [...areas],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <Services />
        <Advantages />
        <Process />
        <ServiceArea />
        <Testimonials />
        <Statistics />
        <Brands />
        <WhyCta />
      </main>
      <Footer />
      <FloatingWhatsapp />
    </>
  );
}
