import Image from "next/image";
import Link from "next/link";
import { ServiceOrderLauncher } from "@/components/shared/service-order-dialog/launcher";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { siteConfig } from "@/lib/config";
import { createGmailComposeUrl, createWhatsAppUrl } from "@/lib/contact-links";
import { bookingComplaints } from "@/modules/refrigerator/data";
import {
  freezerComplaints,
  freezerCallToActionImage,
  freezerServices,
  freezerSteps,
  type FreezerService,
} from "@/modules/freezer/data";
import { styles } from "./refrigerator-page.styles";

const serviceOrderTypes = freezerServices.map(
  ({ slug, title, image, imageAlt }) => ({
    value: slug,
    label: title,
    image,
    imageAlt,
  }),
);
const serviceOrderComplaints = bookingComplaints.map(({ slug, title }) => ({
  value: slug,
  label: title,
}));
const generalWhatsAppUrl = createWhatsAppUrl(
  "Halo Prima Cooler, saya ingin konsultasi mengenai layanan service freezer.",
);
const emailComposeUrl = createGmailComposeUrl(
  "Konsultasi service freezer",
  "Halo Prima Cooler, saya ingin berkonsultasi mengenai layanan service freezer.",
);

interface FreezerPageProps {
  service?: FreezerService;
}

const pendingReviews = [
  {
    quote: "Testimoni pelanggan akan ditampilkan setelah materi disetujui.",
  },
  {
    quote: "Kutipan ulasan Freezer menunggu konfirmasi sebelum ditayangkan.",
  },
  {
    quote: "Ulasan terverifikasi akan ditampilkan pada bagian ini.",
  },
] as const;

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" className={styles.whatsappIcon} viewBox="0 0 24 24">
      <path d="M20.5 11.8a8.6 8.6 0 0 1-12.7 7.5L3 20.5l1.3-4.6a8.6 8.6 0 1 1 16.2-4.1Z" />
      <path d="M8.7 7.7c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.5.6c-.2.2-.2.4 0 .6.4.7 1 1.3 1.7 1.7.2.1.4.1.6-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.6.5-1-.1-2.2-.7-3.4-1.8-1.4-1.2-2.2-2.7-2.4-3.7-.2-.7.1-1.4.5-1.8Z" />
    </svg>
  );
}

function PendingReviewStars({ large = false }: { large?: boolean }) {
  const className = large ? styles.ratingStars : styles.stars;

  return (
    <span
      aria-label="Bintang rating belum diverifikasi"
      className={`${className} freezerPendingStars`}
      role="img"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <svg
          aria-hidden="true"
          className={styles.starIcon}
          key={index}
          viewBox="0 0 20 20"
        >
          <path d="m10 1.5 2.6 5.3 5.9.9-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9L1.5 7.7l5.9-.9L10 1.5Z" />
        </svg>
      ))}
    </span>
  );
}

type ComplaintIconName = (typeof freezerComplaints)[number]["icon"];

function ComplaintIcon({ icon }: { icon: ComplaintIconName }) {
  const paths: Record<ComplaintIconName, string> = {
    snowflake:
      "M12 3v18m-7.8-13.5 15.6 9m-15.6 0 15.6-9M9 5l3 2 3-2m-6 14 3-2 3 2",
    ice: "M5 5h14l-2 14H7L5 5Zm3 4 2 2m4 0 2-2M9 14h6",
    sound: "M4 10v4h3l5 4V6l-5 4H4Zm11-1a5 5 0 0 1 0 6m2-9a9 9 0 0 1 0 12",
    drop: "M12 3s6 6.3 6 11a6 6 0 1 1-12 0c0-4.7 6-11 6-11Z",
    door: "M6 3h12v18H6zM9 6v12m5-7h1",
    compressor: "M4 8h16v10H4zM8 5h8m-8 16h8m-7-10 2 2 4-4",
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d={paths[icon]} />
    </svg>
  );
}

function SiteHeader({ detail }: { detail: boolean }) {
  return (
    <header className={styles.header}>
      <div className={`${styles.container} ${styles.headerInner}`}>
        <Link
          aria-label="Prima Cooler, ke beranda"
          className={styles.logo}
          href="/"
        >
          <Image
            alt="Prima Cooler Teknik"
            className={styles.brandLogo}
            height={72}
            priority
            src="/images/kulkas/brand-logo.png"
            width={200}
          />
        </Link>
        <nav aria-label="Navigasi utama" className={styles.nav}>
          <Link href="/">Beranda</Link>
          <Link href="/kulkas">Kulkas</Link>
          <Link
            aria-current={detail ? undefined : "page"}
            className={detail ? undefined : styles.navActive}
            href="/freezer"
          >
            Freezer
          </Link>
          <Link href="#contact">Chiller</Link>
          <Link href="#contact">Kontak Kami</Link>
        </nav>
        <div className={styles.headerActions}>
          <ThemeToggle />
          <ServiceOrderLauncher
            href={generalWhatsAppUrl}
            label={`Hubungi Prima Cooler via WhatsApp di ${siteConfig.contact.whatsappDisplay}`}
            className={styles.headerWhatsApp}
            complaints={serviceOrderComplaints}
            serviceName="Freezer"
            types={serviceOrderTypes}
          >
            <WhatsAppIcon />
            <span>{siteConfig.contact.whatsappDisplay}</span>
          </ServiceOrderLauncher>
        </div>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className={styles.footer} id="contact">
      <div className={`${styles.container} ${styles.footerGrid}`}>
        <div className={styles.footerBrand} id="tentang-kami">
          <Link
            aria-label="Prima Cooler, ke beranda"
            className={styles.logo}
            href="/"
          >
            <Image
              alt="Prima Cooler Teknik"
              className={styles.brandLogo}
              height={72}
              loading="lazy"
              src="/images/kulkas/brand-logo.png"
              width={200}
            />
          </Link>
          <p>
            Prima Cooler menyediakan layanan service kulkas, freezer, chiller,
            dan showcase.
          </p>
        </div>
        <div>
          <h2>Layanan</h2>
          <ul>
            <li>
              <Link href="/kulkas">Service Kulkas</Link>
            </li>
            <li>
              <Link href="/freezer">Service Freezer</Link>
            </li>
            <li>
              <Link href="#contact">Service Chiller</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2>Informasi</h2>
          <ul>
            <li>
              <Link href="#tentang-kami">Tentang Kami</Link>
            </li>
            <li>
              <Link href="#cara-kerja">Cara Kerja</Link>
            </li>
            <li>
              <Link href="#jenis-freezer">Jenis Freezer</Link>
            </li>
            <li>
              <Link href="#contact">Kontak Kami</Link>
            </li>
          </ul>
        </div>
        <div className={styles.footerContact}>
          <h2>Hubungi Kami</h2>
          <span>WHATSAPP</span>
          <ServiceOrderLauncher
            href={generalWhatsAppUrl}
            label="Hubungi Prima Cooler via WhatsApp"
            complaints={serviceOrderComplaints}
            serviceName="Freezer"
            types={serviceOrderTypes}
          >
            {siteConfig.contact.whatsappDisplay}
          </ServiceOrderLauncher>
          <span>EMAIL</span>
          <a href={emailComposeUrl} rel="noopener noreferrer" target="_blank">
            {siteConfig.contact.email}
          </a>
        </div>
      </div>
      <div className={`${styles.container} ${styles.footerBottom}`}>
        <span>Service Freezer</span>
        <span>© 2024 Prima Cooler. All Rights Reserved.</span>
      </div>
    </footer>
  );
}

function Hero({ service }: { service?: FreezerService }) {
  const description = service
    ? service.seoDescription
    : "Konsultasikan masalah freezer chest, upright, showcase, maupun box mini. Sampaikan jenis unit dan keluhan kepada Prima Cooler melalui WhatsApp.";

  return (
    <section aria-labelledby="page-title" className={styles.hero}>
      <div className={styles.container}>
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href="/">Beranda</Link>
          <span aria-hidden="true">›</span>
          {service ? (
            <>
              <Link href="/freezer">Freezer</Link>
              <span aria-hidden="true">›</span>
              <span aria-current="page">{service.title}</span>
            </>
          ) : (
            <span aria-current="page">Freezer</span>
          )}
        </nav>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <h1 id="page-title">
              {service ? (
                <>
                  Service <span>{service.title}</span>
                  <br />
                  Profesional
                </>
              ) : (
                <>
                  Service <span>Freezer</span>
                  <br />
                  Profesional
                </>
              )}
            </h1>
            <p>{description}</p>
            <div className={styles.heroActions}>
              <ServiceOrderLauncher
                href={generalWhatsAppUrl}
                label={`Konsultasi ${service?.title ?? "service freezer"} via WhatsApp`}
                className={styles.primaryButton}
                complaints={serviceOrderComplaints}
                initialType={service?.slug}
                serviceName="Freezer"
                types={serviceOrderTypes}
              >
                <WhatsAppIcon />
                Konsultasi via WhatsApp
              </ServiceOrderLauncher>
              <Link
                className={styles.secondaryButton}
                href={service ? "/freezer#jenis-freezer" : "#jenis-freezer"}
              >
                {service ? "Jenis Freezer" : "Lihat Layanan"}
              </Link>
            </div>
            <ul aria-label="Informasi layanan" className={styles.benefitList}>
              <li>
                <span aria-hidden="true" className={styles.benefitIcon}>
                  <svg viewBox="0 0 24 24">
                    <path d="M4 7h16M6 7v12h12V7M9 7V4h6v3m-6 5h6" />
                  </svg>
                </span>
                Chest, upright, showcase
              </li>
              <li>
                <span aria-hidden="true" className={styles.benefitIcon}>
                  <svg viewBox="0 0 24 24">
                    <path d="M4 5h16v14H4zM8 9h8m-8 4h5" />
                  </svg>
                </span>
                Freezer box mini
              </li>
              <li>
                <span aria-hidden="true" className={styles.benefitIcon}>
                  <svg viewBox="0 0 24 24">
                    <path d="M20 11.5a7.5 7.5 0 0 1-11 6.6L4 20l1.4-4.4A7.5 7.5 0 1 1 20 11.5Z" />
                  </svg>
                </span>
                Konsultasi WhatsApp
              </li>
              <li>
                <span aria-hidden="true" className={styles.benefitIcon}>
                  <svg viewBox="0 0 24 24">
                    <path d="M4 6h16v12H4zM4 7l8 6 8-6" />
                  </svg>
                </span>
                Kontak email tersedia
              </li>
            </ul>
          </div>
          <div className={`${styles.heroImageFrame} freezerHeroFrame`}>
            <Image
              alt="Teknisi sedang memperbaiki freezer komersial di dapur usaha"
              className={styles.heroImage}
              height={400}
              priority
              sizes="(max-width: 760px) 100vw, 50vw"
              src="/images/freezer/teknisi-freezer.jpg"
              width={593}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceTypes() {
  return (
    <section
      aria-labelledby="types-title"
      className={`${styles.section} ${styles.typesSection}`}
      id="jenis-freezer"
    >
      <div className={styles.container}>
        <p className={styles.eyebrow}>LAYANAN KAMI</p>
        <h2 className={styles.sectionTitle} id="types-title">
          Jenis Freezer yang Kami Layani
        </h2>
        <div className={styles.typeGrid}>
          {freezerServices.map((service) => (
            <article className={styles.typeCard} key={service.slug}>
              <Image
                alt={service.imageAlt}
                className={styles.typeImage}
                height={188}
                loading="lazy"
                sizes="(max-width: 620px) 100vw, (max-width: 1000px) 50vw, 25vw"
                src={service.image}
                width={282}
              />
              <div className={styles.typeCardBody}>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <ul>
                  {service.benefits.slice(0, 2).map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
                <ServiceOrderLauncher
                  href={createWhatsAppUrl(service.whatsappMessage)}
                  initialType={service.slug}
                  label={`Lihat layanan ${service.title}`}
                  className={`${styles.cardButton} freezerCardButton`}
                  complaints={serviceOrderComplaints}
                  serviceName="Freezer"
                  types={serviceOrderTypes}
                >
                  Lihat Layanan
                </ServiceOrderLauncher>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CommonComplaints() {
  return (
    <section
      aria-labelledby="complaints-title"
      className={`${styles.section} ${styles.complaintsSection}`}
      id="keluhan-freezer"
    >
      <div className={styles.container}>
        <p className={styles.eyebrow}>MASALAH FREEZER</p>
        <h2 className={styles.sectionTitle} id="complaints-title">
          Keluhan Umum
        </h2>
        <ul className={styles.complaintGrid}>
          {freezerComplaints.map((complaint) => (
            <li className={styles.complaintCard} key={complaint.slug}>
              <span
                className={`${styles.complaintIcon} ${styles[complaint.tone]}`}
              >
                <ComplaintIcon icon={complaint.icon} />
              </span>
              <div>
                <h3>{complaint.title}</h3>
                <p>{complaint.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function WorkProcess() {
  return (
    <section
      aria-labelledby="process-title"
      className={`${styles.section} ${styles.processSection}`}
      id="cara-kerja"
    >
      <div className={styles.container}>
        <p className={styles.eyebrow}>CARA KERJA KAMI</p>
        <h2 className={styles.sectionTitle} id="process-title">
          Proses Mudah &amp; Cepat
        </h2>
        <ol className={styles.steps}>
          {freezerSteps.map((step, index) => (
            <li className={styles.step} key={step.title}>
              <span className={styles.stepNumber}>{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ReviewsNotice() {
  return (
    <section
      aria-labelledby="reviews-title"
      className={`${styles.section} ${styles.testimonialsSection}`}
      id="ulasan"
    >
      <div className={styles.container}>
        <h2 className={styles.testimonialsTitle} id="reviews-title">
          Apa Kata Pelanggan Freezer
        </h2>
        <div className={`${styles.testimonialGrid} freezerReviewGrid`}>
          {pendingReviews.map((review) => (
            <article
              className={`${styles.testimonialCard} freezerPendingReview`}
              key={review.quote}
            >
              <PendingReviewStars />
              <blockquote>{review.quote}</blockquote>
              <div className={styles.reviewAuthor}>
                <span
                  aria-hidden="true"
                  className={`${styles.avatar} freezerReviewAvatar`}
                >
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="8" r="3" />
                    <path d="M5 21a7 7 0 0 1 14 0" />
                  </svg>
                </span>
                <span>
                  <strong>Nama pelanggan</strong>
                  <small>Menunggu verifikasi</small>
                </span>
              </div>
            </article>
          ))}
        </div>
        <div className={styles.rating}>
          <p>
            <strong>—</strong>
            <PendingReviewStars large />
          </p>
          <span>Rating dan jumlah ulasan menunggu verifikasi</span>
        </div>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section aria-labelledby="cta-title" className={styles.ctaSection}>
      <div
        className={`${styles.container} ${styles.ctaBanner} freezerCtaBanner`}
      >
        <div className={styles.ctaCopy}>
          <h2 id="cta-title">
            Freezer Anda Bermasalah?
            <br />
            Hubungi Kami Sekarang
          </h2>
          <p>
            Sampaikan jenis freezer dan keluhannya. Tim Prima Cooler dapat
            membantu mengarahkan konsultasi awal melalui WhatsApp.
          </p>
          <div className={styles.ctaActions}>
            <ServiceOrderLauncher
              href={generalWhatsAppUrl}
              label="Konsultasi service freezer via WhatsApp"
              className={styles.bookingButton}
              complaints={serviceOrderComplaints}
              serviceName="Freezer"
              types={serviceOrderTypes}
            >
              <WhatsAppIcon />
              Konsultasi via WhatsApp
            </ServiceOrderLauncher>
          </div>
        </div>
        <Image
          alt={freezerCallToActionImage.alt}
          className={styles.ctaImage}
          height={303}
          loading="lazy"
          sizes="(max-width: 760px) 80vw, 300px"
          src={freezerCallToActionImage.src}
          width={300}
        />
      </div>
    </section>
  );
}

function FreezerDetail({ service }: { service: FreezerService }) {
  return (
    <section
      aria-labelledby="detail-title"
      className={`${styles.section} ${styles.complaintsSection}`}
    >
      <div className={styles.container}>
        <p className={styles.eyebrow}>DETAIL LAYANAN</p>
        <h2 className={styles.sectionTitle} id="detail-title">
          Konsultasi {service.title}
        </h2>
        <p className="freezerDetailSummary">{service.summary}</p>
        <h3 className="freezerDetailSubheading">
          Keluhan yang dapat disampaikan
        </h3>
        <ul className="freezerDetailBenefits">
          {service.benefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </ul>
        <div className="freezerDetailActions">
          <ServiceOrderLauncher
            href={createWhatsAppUrl(service.whatsappMessage)}
            label={`Konsultasi service ${service.title} via WhatsApp`}
            className={styles.primaryButton}
            complaints={serviceOrderComplaints}
            initialType={service.slug}
            serviceName="Freezer"
            types={serviceOrderTypes}
          >
            <WhatsAppIcon />
            Konsultasi via WhatsApp
          </ServiceOrderLauncher>
          <Link className={styles.secondaryButton} href="/freezer">
            Kembali ke Freezer
          </Link>
        </div>
      </div>
    </section>
  );
}

export function FreezerPage({ service }: FreezerPageProps) {
  const isDetail = Boolean(service);

  return (
    <div className={styles.page}>
      <SiteHeader detail={isDetail} />
      <main>
        <Hero service={service} />
        {service ? (
          <FreezerDetail service={service} />
        ) : (
          <>
            <ServiceTypes />
            <CommonComplaints />
            <WorkProcess />
            <ReviewsNotice />
          </>
        )}
        <CallToAction />
      </main>
      <SiteFooter />
    </div>
  );
}
