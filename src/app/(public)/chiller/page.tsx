import Image from "next/image";
import Link from "next/link";
import showcase from "@/assets/chiller/showcase.png";
import wineCta from "@/assets/chiller/wine-cta.png";
import { ChillerBookingButton } from "@/components/sections/ChillerBookingButton";
import { ChillerBookingProvider } from "@/components/sections/ChillerBookingProvider";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { chillerIssues, chillerServices } from "@/modules/services/chiller";
import {
  createBreadcrumbJsonLd,
  createPageMetadata,
  serializeJsonLd,
} from "@/lib/seo";
import { siteConfig } from "@/lib/config";

const breadcrumbJsonLd = createBreadcrumbJsonLd([
  { name: "Beranda", path: "/" },
  { name: "Chiller", path: "/chiller" },
]);

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Service Chiller",
  description:
    "Konsultasi perbaikan chiller, showcase, dan cold display untuk kebutuhan usaha.",
  provider: {
    "@type": "Organization",
    name: siteConfig.brand,
  },
};

export const metadata = createPageMetadata({
  title: "Service Chiller Komersial untuk Usaha | Prima Cooler",
  description:
    "Konsultasikan perbaikan chiller, showcase, dan cold display untuk usaha Anda. Pilih jenis unit dan keluhan, lalu hubungi Prima Cooler via WhatsApp.",
  canonicalPath: "/chiller",
  keywords: ["service chiller", "jasa service chiller", "perbaikan chiller"],
  ogImage: showcase.src,
});

const serviceSteps = [
  {
    number: "01",
    title: "Hubungi Kami",
    text: "Pilih jenis chiller dan sampaikan keluhan melalui WhatsApp.",
  },
  {
    number: "02",
    title: "Konfirmasi Kebutuhan",
    text: "Ceritakan kondisi unit agar kebutuhan pemeriksaan lebih jelas.",
  },
  {
    number: "03",
    title: "Atur Jadwal",
    text: "Konfirmasikan jadwal dan informasi layanan sebelum kunjungan.",
  },
  {
    number: "04",
    title: "Pemeriksaan Unit",
    text: "Sampaikan gejala yang ditemukan untuk membantu pemeriksaan.",
  },
  {
    number: "05",
    title: "Diskusi Solusi",
    text: "Bahas langkah perbaikan dan persetujuan sebelum pengerjaan.",
  },
] as const;

export default function ChillerPage() {
  return (
    <ChillerBookingProvider>
      <Header activePage="chiller" />
      <main>
        <script
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(breadcrumbJsonLd),
          }}
          type="application/ld+json"
        />
        <script
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceJsonLd) }}
          type="application/ld+json"
        />
        <section aria-labelledby="chiller-title" className="chiller-hero">
          <div className="page-container">
            <nav aria-label="Breadcrumb" className="breadcrumbs">
              <Link href="/">Beranda</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Chiller</span>
            </nav>
            <div className="chiller-hero__grid">
              <div className="chiller-hero__copy">
                <p className="eyebrow">Prima Cooler · Layanan pendingin</p>
                <h1 id="chiller-title">Service Chiller untuk Usaha</h1>
                <p className="chiller-hero__description">
                  Konsultasikan perbaikan chiller, showcase, dan cold display
                  untuk kebutuhan usaha Anda. Pilih jenis unit dan ceritakan
                  keluhannya agar konsultasi lebih terarah.
                </p>
                <div className="chiller-hero__actions">
                  <ChillerBookingButton
                    label="Konsultasi via WhatsApp"
                    variant="green"
                  />
                  <Link
                    className="button button--outline"
                    href="#jenis-chiller"
                  >
                    Lihat Jenis Layanan
                  </Link>
                </div>
                <ul className="hero-points">
                  <li>
                    <span aria-hidden="true">✓</span>
                    Berbagai jenis chiller usaha
                  </li>
                  <li>
                    <span aria-hidden="true">✓</span>
                    Konsultasi berdasarkan keluhan
                  </li>
                  <li>
                    <span aria-hidden="true">✓</span>
                    Informasi unit sebelum pemeriksaan
                  </li>
                  <li>
                    <span aria-hidden="true">✓</span>
                    Pesan dengan detail jenis dan keluhan
                  </li>
                </ul>
              </div>
              <div className="chiller-hero__image">
                <Image
                  alt="Showcase chiller untuk memajang kue dan produk dingin"
                  className="image-cover"
                  fetchPriority="high"
                  height={510}
                  priority
                  src={showcase}
                  width={700}
                />
                <span className="image-caption">
                  Konsultasi perbaikan chiller dan showcase
                </span>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="service-types-title"
          className="section section--white"
          id="jenis-chiller"
        >
          <div className="page-container">
            <div className="section-heading">
              <p className="eyebrow">Layanan Kami</p>
              <h2 id="service-types-title">Jenis Chiller yang Kami Layani</h2>
              <p>
                Pilih jenis unit untuk melihat informasi layanan dan
                menyampaikan keluhan yang dialami.
              </p>
            </div>
            <div className="service-grid">
              {chillerServices.map((service) => (
                <article className="service-card" key={service.slug}>
                  <Link
                    aria-label={`Lihat layanan ${service.title}`}
                    className="service-card__image"
                    href={`/layanan/${service.slug}`}
                  >
                    <Image
                      alt={service.imageAlt}
                      className="image-cover"
                      height={240}
                      loading="lazy"
                      src={service.image}
                      width={320}
                    />
                  </Link>
                  <div className="service-card__content">
                    <h3>
                      <Link href={`/layanan/${service.slug}`}>
                        {service.title}
                      </Link>
                    </h3>
                    <p>{service.summary}</p>
                    <ul>
                      {service.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                    <div className="service-card__actions">
                      <Link
                        className="button button--card"
                        href={`/layanan/${service.slug}`}
                      >
                        Detail
                      </Link>
                      <ChillerBookingButton
                        initialServiceSlug={service.slug}
                        label="Pesan"
                        variant="outline"
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="issues-title"
          className="section section--tint"
          id="keluhan"
        >
          <div className="page-container">
            <div className="section-heading">
              <p className="eyebrow">Masalah Chiller</p>
              <h2 id="issues-title">Keluhan Umum pada Chiller</h2>
              <p>
                Kenali gejala pada unit dan pilih keluhan yang paling sesuai
                saat menghubungi kami.
              </p>
            </div>
            <ul className="issue-grid">
              {chillerIssues.map((issue, index) => (
                <li className="issue-card" key={issue.title}>
                  <span aria-hidden="true" className="issue-card__icon">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <strong>{issue.title}</strong>
                    <span>{issue.description}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          aria-labelledby="process-title"
          className="section section--tint section--process"
          id="proses"
        >
          <div className="page-container">
            <div className="section-heading">
              <p className="eyebrow">Cara Kerja Kami</p>
              <h2 id="process-title">Proses Konsultasi yang Jelas</h2>
            </div>
            <ol className="process-list">
              {serviceSteps.map((step) => (
                <li className="process-step" key={step.number}>
                  <span className="process-step__number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="contact-title"
          className="section section--cta"
        >
          <div className="page-container">
            <div className="contact-banner">
              <div className="contact-banner__copy">
                <p className="eyebrow">Butuh bantuan untuk unit Anda?</p>
                <h2 id="contact-title">
                  Chiller Bermasalah? Mari Konsultasikan.
                </h2>
                <p>
                  Pilih jenis chiller dan keluhan. Informasi tersebut akan
                  disertakan dalam pesan WhatsApp Anda.
                </p>
                <ChillerBookingButton
                  label="Pesan Service via WhatsApp"
                  variant="green"
                />
              </div>
              <Image
                alt="Wine chiller dengan ruang penyimpanan minuman"
                className="contact-banner__image image-cover"
                height={377}
                loading="lazy"
                src={wineCta}
                width={371}
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </ChillerBookingProvider>
  );
}
