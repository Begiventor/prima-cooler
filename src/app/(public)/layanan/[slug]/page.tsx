import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import freezerTechnician from "@/assets/images/freezer/teknisi-freezer.jpg";
import { ChillerBookingButton } from "@/components/sections/ChillerBookingButton";
import { ChillerBookingProvider } from "@/components/sections/ChillerBookingProvider";
import { Footer } from "@/components/sections/footer";
import { FreezerPage } from "@/components/sections/freezer-page";
import { Header } from "@/components/sections/header";
import { ChillerSiteFooter } from "@/components/shared/ChillerSiteFooter";
import { ChillerSiteHeader } from "@/components/shared/ChillerSiteHeader";
import { siteConfig } from "@/lib/config";
import {
  createBreadcrumbJsonLd,
  createPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";
import { freezerServices } from "@/modules/freezer/data";
import { refrigeratorTypes } from "@/modules/refrigerator/data";
import {
  type ChillerService,
  chillerServices,
  getChillerService,
} from "@/modules/services/chiller";

type FreezerService = (typeof freezerServices)[number];
type RefrigeratorType = (typeof refrigeratorTypes)[number];

interface DetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return [
    ...chillerServices.map(({ slug }) => ({ slug })),
    ...freezerServices.map(({ slug }) => ({ slug })),
    ...refrigeratorTypes.map(({ slug }) => ({ slug })),
  ];
}

export async function generateMetadata({
  params,
}: DetailPageProps): Promise<Metadata> {
  const { slug } = await params;

  const chiller = getChillerService(slug);
  if (chiller) {
    return createPageMetadata({
      title: `Service ${chiller.title} | Prima Cooler`,
      description: chiller.seoDescription,
      canonicalPath: `/layanan/${chiller.slug}`,
      keywords: [
        `service ${chiller.title.toLowerCase()}`,
        "service chiller",
      ],
      ogImage: chiller.image,
    });
  }

  const freezer = freezerServices.find((item) => item.slug === slug);
  if (freezer) {
    return createPageMetadata({
      title: `Service ${freezer.title} Jabodetabek | Prima Cooler`,
      description: freezer.seoDescription,
      canonicalPath: `/layanan/${freezer.slug}`,
      keywords: [
        `service ${freezer.title.toLowerCase()}`,
        "service freezer Jabodetabek",
        "jasa service freezer",
      ],
      ogImage: freezerTechnician.src,
    });
  }

  const refrigerator = refrigeratorTypes.find((item) => item.slug === slug);
  if (refrigerator) {
    return createPageMetadata({
      title: `Service ${refrigerator.title} | Prima Cooler`,
      description: refrigerator.description,
      canonicalPath: `/layanan/${refrigerator.slug}`,
      keywords: [
        `service ${refrigerator.title.toLowerCase()}`,
        "service kulkas",
      ],
      ogImage: refrigerator.image,
    });
  }

  return {
    title: "Layanan tidak ditemukan | Prima Cooler",
    robots: { index: false, follow: false },
  };
}

export default async function DetailPage({ params }: DetailPageProps) {
  const { slug } = await params;

  const chiller = getChillerService(slug);
  if (chiller) {
    return <ChillerDetail service={chiller} />;
  }

  const freezer = freezerServices.find((item) => item.slug === slug);
  if (freezer) {
    return <FreezerDetail service={freezer} />;
  }

  const refrigerator = refrigeratorTypes.find((item) => item.slug === slug);
  if (refrigerator) {
    return <RefrigeratorDetail service={refrigerator} />;
  }

  notFound();
}

function ChillerDetail({ service }: { service: ChillerService }) {
  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Chiller", path: "/chiller" },
    { name: service.title, path: `/layanan/${service.slug}` },
  ]);
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Service ${service.title}`,
    description: service.seoDescription,
    provider: {
      "@type": "Organization",
      name: siteConfig.brand,
    },
  };

  return (
    <ChillerBookingProvider>
      <ChillerSiteHeader />
      <main>
        <script
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(breadcrumbJsonLd),
          }}
          type="application/ld+json"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(serviceJsonLd),
          }}
          type="application/ld+json"
        />
        <section className="detail-hero">
          <div className="page-container">
            <nav aria-label="Breadcrumb" className="breadcrumbs">
              <Link href="/">Beranda</Link>
              <span aria-hidden="true">/</span>
              <Link href="/chiller">Chiller</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{service.title}</span>
            </nav>
            <div className="detail-hero__grid">
              <div>
                <p className="eyebrow">Layanan Chiller</p>
                <h1>Service {service.title}</h1>
                <p className="detail-hero__description">{service.detail}</p>
                <ChillerBookingButton
                  initialServiceSlug={service.slug}
                  label="Konsultasikan Keluhan"
                  variant="green"
                />
              </div>
              <div className="detail-hero__image">
                <Image
                  alt={service.imageAlt}
                  className="image-cover"
                  fetchPriority="high"
                  height={377}
                  priority
                  src={service.image}
                  width={700}
                />
              </div>
            </div>
          </div>
        </section>
        <section className="section section--white">
          <div className="page-container detail-content">
            <div>
              <p className="eyebrow">Informasi Layanan</p>
              <h2>Mengenal {service.title}</h2>
              <p>{service.detail}</p>
            </div>
            <aside className="detail-checklist">
              <h2>Informasi yang bisa disiapkan</h2>
              <ul>
                {service.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
              <ChillerBookingButton
                initialServiceSlug={service.slug}
                label="Pilih Keluhan"
                variant="primary"
              />
            </aside>
          </div>
        </section>
        <section className="section section--tint">
          <div className="page-container detail-related">
            <div>
              <p className="eyebrow">Layanan Lain</p>
              <h2>Jenis Chiller Lainnya</h2>
            </div>
            <ul>
              {chillerServices
                .filter((item) => item.slug !== service.slug)
                .map((item) => (
                  <li key={item.slug}>
                    <Link href={`/layanan/${item.slug}`}>{item.title}</Link>
                  </li>
                ))}
            </ul>
            <Link className="text-link" href="/chiller">
              Kembali ke halaman Chiller
            </Link>
          </div>
        </section>
      </main>
      <ChillerSiteFooter />
    </ChillerBookingProvider>
  );
}

function createFreezerStructuredData(
  serviceName: string,
  description: string,
  servicePath: string,
) {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Service ${serviceName}`,
    description,
    provider: {
      "@type": "Organization",
      name: siteConfig.brand,
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Jabodetabek",
    },
  };

  if (!siteConfig.domain) {
    return service;
  }

  return [
    service,
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Beranda",
          item: new URL("/", siteConfig.domain).toString(),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Freezer",
          item: new URL("/freezer", siteConfig.domain).toString(),
        },
        {
          "@type": "ListItem",
          position: 3,
          name: serviceName,
          item: new URL(servicePath, siteConfig.domain).toString(),
        },
      ],
    },
  ];
}

function FreezerDetail({ service }: { service: FreezerService }) {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            createFreezerStructuredData(
              service.title,
              service.seoDescription,
              `/layanan/${service.slug}`,
            ),
          ),
        }}
        type="application/ld+json"
      />
      <FreezerPage service={service} />
    </>
  );
}

function RefrigeratorDetail({ service }: { service: RefrigeratorType }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Service ${service.title}`,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: siteConfig.brand,
    },
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        type="application/ld+json"
      />
      <Header activePage="kulkas" />
      <main>
        <section className="detail-hero">
          <div className="page-container">
            <nav aria-label="Breadcrumb" className="breadcrumbs">
              <Link href="/">Beranda</Link>
              <span aria-hidden="true">/</span>
              <Link href="/kulkas">Kulkas</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{service.title}</span>
            </nav>
            <div className="detail-hero__grid">
              <div>
                <p className="eyebrow">Layanan Kulkas</p>
                <h1>Service {service.title}</h1>
                <p className="detail-hero__description">
                  {service.description}
                </p>
              </div>
              <div className="detail-hero__image">
                <Image
                  alt={service.imageAlt}
                  className="image-cover"
                  fetchPriority="high"
                  height={377}
                  priority
                  src={service.image}
                  width={700}
                />
              </div>
            </div>
          </div>
        </section>
        <section className="section section--white">
          <div className="page-container detail-content">
            <div>
              <p className="eyebrow">Informasi Layanan</p>
              <h2>Mengenal {service.title}</h2>
              <p>{service.description}</p>
            </div>
            <aside className="detail-checklist">
              <h2>Keluhan yang Sering Terjadi</h2>
              <ul>
                {service.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </aside>
          </div>
        </section>
        <section className="section section--tint">
          <div className="page-container detail-related">
            <div>
              <p className="eyebrow">Layanan Lain</p>
              <h2>Jenis Kulkas Lainnya</h2>
            </div>
            <ul>
              {refrigeratorTypes
                .filter((item) => item.slug !== service.slug)
                .map((item) => (
                  <li key={item.slug}>
                    <Link href={`/layanan/${item.slug}`}>{item.title}</Link>
                  </li>
                ))}
            </ul>
            <Link className="text-link" href="/kulkas">
              Kembali ke halaman Kulkas
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}