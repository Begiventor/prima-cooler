import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { createGmailComposeUrl, createWhatsAppUrl } from "@/lib/contact-links";
import { ServiceOrderLauncher } from "@/components/shared/service-order-dialog/launcher";
import {
  approvedServiceBenefits,
  bookingComplaints,
  refrigeratorComplaints,
  refrigeratorTypes,
  serviceSteps,
  testimonials,
} from "@/modules/refrigerator/data";
import { ThemeToggle } from "../ui/theme-toggle";
import { styles } from "./refrigerator-page.styles";

const generalWhatsAppUrl = createWhatsAppUrl(
  "Halo Prima Cooler, saya ingin konsultasi mengenai layanan service kulkas.",
);
const emailComposeUrl = createGmailComposeUrl(
  "Konsultasi service kulkas",
  "Halo Prima Cooler, saya ingin berkonsultasi mengenai layanan service kulkas.",
);
const serviceOrderTypes = refrigeratorTypes.map(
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

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" className={styles.whatsappIcon} viewBox="0 0 24 24">
      <path d="M20.5 11.8a8.6 8.6 0 0 1-12.7 7.5L3 20.5l1.3-4.6a8.6 8.6 0 1 1 16.2-4.1Z" />
      <path d="M8.7 7.7c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.5.6c-.2.2-.2.4 0 .6.4.7 1 1.3 1.7 1.7.2.1.4.1.6-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5 0 .4-.2 1.1-.6 1.4-.4.4-1 .6-1.6.5-1-.1-2.2-.7-3.4-1.8-1.4-1.2-2.2-2.7-2.4-3.7-.2-.7.1-1.4.5-1.8Z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg aria-hidden="true" className={styles.starIcon} viewBox="0 0 20 20">
      <path d="m10 1.5 2.6 5.3 5.9.9-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9L1.5 7.7l5.9-.9L10 1.5Z" />
    </svg>
  );
}

function ComplaintIcon({ icon }: { icon: string }) {
  const paths: Record<string, string> = {
    snowflake:
      "M12 3v18m-7.8-13.5 15.6 9m-15.6 0 15.6-9M9 5l3 2 3-2m-6 14 3-2 3 2",
    sound: "M4 10v4h3l5 4V6l-5 4H4Zm11-1a5 5 0 0 1 0 6m2-9a9 9 0 0 1 0 12",
    drop: "M12 3s6 6.3 6 11a6 6 0 1 1-12 0c0-4.7 6-11 6-11Z",
    ice: "M5 5h14l-2 14H7L5 5Zm3 4 2 2m4 0 2-2M9 14h6",
    bulb: "M9 18h6m-5 3h4m-2-19a7 7 0 0 0-4 12.7c.6.4 1 1.1 1 1.8h6c0-.7.4-1.4 1-1.8A7 7 0 0 0 12 2Z",
    wind: "M3 8h13a2 2 0 1 0-2-2m-11 6h17a2 2 0 1 1-2 2m-15 4h9a2 2 0 1 0-2 2",
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d={paths[icon] ?? paths.snowflake} />
    </svg>
  );
}

export function RefrigeratorPage() {
  return (
    <div className={styles.page}>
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
            <Link
              aria-current="page"
              className={styles.navActive}
              href="/kulkas"
            >
              Kulkas
            </Link>
            <Link href="#contact">Freezer</Link>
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
              serviceName="Kulkas"
              types={serviceOrderTypes}
            >
              <WhatsAppIcon />
              <span>{siteConfig.contact.whatsappDisplay}</span>
            </ServiceOrderLauncher>
          </div>
        </div>
      </header>

      <main>
        <section aria-labelledby="page-title" className={styles.hero}>
          <div className={styles.container}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
              <Link href="/">Beranda</Link>
              <span aria-hidden="true">›</span>
              <span aria-current="page">Kulkas</span>
            </nav>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <h1 id="page-title">
                  Jasa Service <span>Kulkas</span> Profesional
                </h1>
                <p>
                  Solusi perbaikan kulkas 1 pintu, 2 pintu, Side-by-Side, hingga
                  teknologi inverter. Kami menangani segala kerusakan dengan
                  teknisi bersertifikat dan suku cadang asli.
                </p>
                <div className={styles.heroActions}>
                  <ServiceOrderLauncher
                    href={generalWhatsAppUrl}
                    label="Hubungi Prima Cooler via WhatsApp untuk service kulkas"
                    className={styles.primaryButton}
                    complaints={serviceOrderComplaints}
                    serviceName="Kulkas"
                    types={serviceOrderTypes}
                  >
                    <WhatsAppIcon />
                    Hubungi via WhatsApp
                  </ServiceOrderLauncher>
                  <Link className={styles.secondaryButton} href="#jenis-kulkas">
                    Lihat Layanan
                  </Link>
                </div>
                <ul
                  aria-label="Keunggulan layanan"
                  className={styles.benefitList}
                >
                  {approvedServiceBenefits.map((benefit, index) => (
                    <li key={benefit}>
                      <span className={styles.benefitIcon} aria-hidden="true">
                        {index === 0 ? (
                          <svg viewBox="0 0 24 24">
                            <circle cx="12" cy="8" r="3" />
                            <path d="M6 20v-2a6 6 0 0 1 12 0v2M12 3v2m-2-2h4" />
                          </svg>
                        ) : index === 1 ? (
                          <svg viewBox="0 0 24 24">
                            <path d="M12 3 20 6v5c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6l8-3Z" />
                            <path d="m9 12 2 2 4-4" />
                          </svg>
                        ) : index === 2 ? (
                          <svg viewBox="0 0 24 24">
                            <path d="m5 12 4 4L19 6" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24">
                            <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />
                          </svg>
                        )}
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.heroImageFrame}>
                <Image
                  alt="Teknisi Prima Cooler memeriksa kulkas side by side di dapur"
                  className={styles.heroImage}
                  height={367}
                  priority
                  sizes="(max-width: 760px) 100vw, 50vw"
                  src="/images/kulkas/teknisi-kulkas.jpg"
                  width={550}
                />
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="types-title"
          className={`${styles.section} ${styles.typesSection}`}
          id="jenis-kulkas"
        >
          <div className={styles.container}>
            <p className={styles.eyebrow}>LAYANAN KAMI</p>
            <h2 className={styles.sectionTitle} id="types-title">
              Jenis Kulkas yang Kami Layani
            </h2>
            <div className={styles.typeGrid}>
              {refrigeratorTypes.map((type) => (
                <article className={styles.typeCard} key={type.slug}>
                  <Image
                    alt={type.imageAlt}
                    className={styles.typeImage}
                    height={188}
                    loading="lazy"
                    sizes="(max-width: 620px) 100vw, (max-width: 1000px) 50vw, 25vw"
                    src={type.image}
                    width={282}
                  />
                  <div className={styles.typeCardBody}>
                    <h3>{type.title}</h3>
                    <p>{type.description}</p>
                    <ul>
                      {type.benefits.map((benefit) => (
                        <li key={benefit}>{benefit}</li>
                      ))}
                    </ul>
                    <div className={styles.cardActions}>
                      <Link
                        aria-label={`Lihat layanan ${type.title}`}
                        className={styles.cardSecondaryButton}
                        href="#keluhan-kulkas"
                      >
                        Lihat Layanan
                      </Link>
                      <ServiceOrderLauncher
                        href={createWhatsAppUrl(
                          `Halo Prima Cooler, saya ingin service ${type.title}.`,
                        )}
                        initialType={type.slug}
                        label={`Pesan service ${type.title} via WhatsApp`}
                        className={styles.cardButton}
                        complaints={serviceOrderComplaints}
                        serviceName="Kulkas"
                        types={serviceOrderTypes}
                      >
                        Pesan Service
                      </ServiceOrderLauncher>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="complaints-title"
          className={`${styles.section} ${styles.complaintsSection}`}
          id="keluhan-kulkas"
        >
          <div className={styles.container}>
            <p className={styles.eyebrow}>MASALAH KULKAS</p>
            <h2 className={styles.sectionTitle} id="complaints-title">
              Keluhan Umum Kulkas
            </h2>
            <ul className={styles.complaintGrid}>
              {refrigeratorComplaints.map((complaint) => (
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
              {serviceSteps.map((step, index) => (
                <li className={styles.step} key={step.title}>
                  <span className={styles.stepNumber}>{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="testimonials-title"
          className={`${styles.section} ${styles.testimonialsSection}`}
          id="testimoni"
        >
          <div className={styles.container}>
            <h2 className={styles.testimonialsTitle} id="testimonials-title">
              Apa Kata Pelanggan Kulkas
            </h2>
            <div className={styles.testimonialGrid}>
              {testimonials.map((testimonial) => (
                <article
                  className={styles.testimonialCard}
                  key={testimonial.name}
                >
                  <div aria-label="5 dari 5 bintang" className={styles.stars}>
                    {Array.from({ length: 5 }, (_, index) => (
                      <StarIcon key={index} />
                    ))}
                  </div>
                  <blockquote>“{testimonial.quote}”</blockquote>
                  <div className={styles.reviewAuthor}>
                    <span aria-hidden="true" className={styles.avatar}>
                      <Image
                        alt=""
                        height={24}
                        loading="lazy"
                        src={testimonial.avatar}
                        width={24}
                      />
                    </span>
                    <span>
                      <strong>{testimonial.name}</strong>
                      <small>{testimonial.location}</small>
                    </span>
                  </div>
                </article>
              ))}
            </div>
            <div className={styles.rating}>
              <p>
                <strong>4.9</strong>
                <span
                  aria-label="5 dari 5 bintang"
                  className={styles.ratingStars}
                >
                  {Array.from({ length: 5 }, (_, index) => (
                    <StarIcon key={index} />
                  ))}
                </span>
              </p>
              <span>Berdasarkan 500+ ulasan Google Maps</span>
            </div>
          </div>
        </section>

        <section aria-labelledby="cta-title" className={styles.ctaSection}>
          <div className={`${styles.container} ${styles.ctaBanner}`}>
            <div className={styles.ctaCopy}>
              <h2 id="cta-title">
                Kulkas Anda Bermasalah?
                <br />
                Hubungi Kami Sekarang
              </h2>
              <p>
                Jangan biarkan makanan Anda rusak. Tim teknisi kami siap
                meluncur ke lokasi Anda di seluruh area Jabodetabek.
              </p>
              <div className={styles.ctaActions}>
                <ServiceOrderLauncher
                  href={generalWhatsAppUrl}
                  label="Konsultasi service kulkas via WhatsApp"
                  className={styles.bookingButton}
                  complaints={serviceOrderComplaints}
                  serviceName="Kulkas"
                  types={serviceOrderTypes}
                >
                  <WhatsAppIcon />
                  Konsultasi via WhatsApp
                </ServiceOrderLauncher>
              </div>
            </div>
            <Image
              alt="Kulkas side by side yang siap diperiksa teknisi"
              className={styles.ctaImage}
              height={303}
              loading="lazy"
              sizes="(max-width: 760px) 80vw, 300px"
              src="/images/kulkas/kulkas-banner-desktop.png"
              width={301}
            />
          </div>
        </section>
      </main>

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
              dan showcase untuk pelanggan di Jabodetabek.
            </p>
          </div>
          <div>
            <h2>Layanan</h2>
            <ul>
              <li>
                <Link href="#jenis-kulkas">Service Kulkas</Link>
              </li>
              <li>
                <Link href="#contact">Service Freezer</Link>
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
                <Link href="#cta-title">Area Layanan</Link>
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
              serviceName="Kulkas"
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
          <span>Service Kulkas Profesional</span>
          <span>© 2024 Prima Cooler. All Rights Reserved.</span>
        </div>
      </footer>
    </div>
  );
}
