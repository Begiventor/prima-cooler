import { Header } from "@/components/sections/header";
import { AreaLayanan } from "@/components/sections/area-layanan";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Advantages } from "@/components/sections/advantages";
import { Process } from "@/components/sections/process";
import { Testimonials } from "@/components/sections/testimonials";
import { Statistics } from "@/components/sections/statistics";
import { Brands } from "@/components/sections/brands";
import { WhyCta } from "@/components/sections/why-cta";
import { Footer } from "@/components/sections/footer";
import { FloatingPhone } from "@/components/sections/floating-phone";
import { siteConfig } from "@/lib/config";
import { serviceAreas } from "@/modules/area-layanan/data";
import { homeContent } from "@/modules/home/content";

export const instant = true;

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.brand,
    description: homeContent.seo.description,
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    openingHoursSpecification: siteConfig.contact.operatingHoursSchema,
    areaServed: [...serviceAreas],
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
        <AreaLayanan />
        <Testimonials />
        <Statistics />
        <Brands />
        <WhyCta />
      </main>
      <Footer />
      <FloatingPhone />
    </>
  );
}
