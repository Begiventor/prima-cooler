import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/config";
import { createGmailComposeUrl, createPhoneUrl } from "@/lib/contact-links";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { PhoneIcon } from "@/components/sections/phone-icon";
import {
  contactPageContent,
  createAreaConsultationMessage,
  createEmailConsultationContent,
  createEquipmentConsultationMessage,
} from "@/modules/contact/content";

const externalLinkAttributes = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

export function ContactPage() {
  const emailContent = createEmailConsultationContent();
  const whatsappUrl = createWhatsAppUrl(
    "Halo Prima Cooler, saya ingin berkonsultasi mengenai layanan pendingin.",
  );
  const areaUrl = createWhatsAppUrl(createAreaConsultationMessage());

  return (
    <main className="contact-page">
      <section className="contact-hero pb-12 pt-7 sm:pb-16 sm:pt-9">
        <div className="mx-auto w-[min(1120px,calc(100%-2rem))] sm:w-[min(1120px,calc(100%-3rem))]">
          <nav
            aria-label="Breadcrumb"
            className="text-sm font-semibold text-muted"
          >
            <Link className="transition-colors hover:text-brand" href="/">
              Beranda
            </Link>
            <span aria-hidden="true" className="mx-2 text-brand">
              /
            </span>
            <span aria-current="page" className="text-brand">
              Kontak Kami
            </span>
          </nav>
          <div className="mt-9 max-w-3xl sm:mt-12">
            <p className="contact-eyebrow text-sm font-extrabold uppercase tracking-wide">
              {contactPageContent.hero.eyebrow}
            </p>
            <h1 className="mt-4 max-w-2xl text-4xl font-black leading-[1.08] tracking-[-0.045em] text-ink sm:text-5xl lg:text-[58px]">
              {contactPageContent.hero.title}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-muted sm:text-lg">
              {contactPageContent.hero.description}
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-sm font-bold text-brand sm:text-base">
              {contactPageContent.hero.trustPoints.map((point, index) => (
                <li className="flex items-center gap-3" key={point}>
                  {index > 0 ? <span aria-hidden="true">•</span> : null}
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        className="bg-surface py-14 sm:py-20"
        aria-labelledby="contact-options-title"
      >
        <div className="mx-auto grid w-[min(1120px,calc(100%-2rem))] gap-9 sm:w-[min(1120px,calc(100%-3rem))] lg:grid-cols-[0.68fr_1.32fr] lg:gap-8">
          <div className="lg:pt-2">
            <h2
              id="contact-options-title"
              className="text-3xl font-black tracking-[-0.04em] text-ink"
            >
              Hubungi kami
            </h2>
            <p className="mt-2 text-muted">
              Pilih cara yang paling nyaman untuk Anda.
            </p>
            <div className="mt-6 grid gap-4">
              <ContactMethodCard
                action={
                  whatsappUrl ? (
                    <a
                      aria-label="Chat dengan Prima Cooler melalui WhatsApp"
                      className="contact-whatsapp-link font-bold underline-offset-4 hover:underline"
                      href={whatsappUrl}
                      {...externalLinkAttributes}
                    >
                      Chat via WhatsApp <span aria-hidden="true">→</span>
                    </a>
                  ) : null
                }
                description="Kirim keluhan dan foto unit Anda."
                label="WhatsApp"
                value={siteConfig.contact.whatsappDisplay}
                variant="whatsapp"
              />
              <ContactMethodCard
                action={
                  <a
                    aria-label="Telepon Prima Cooler"
                    className="contact-link inline-flex items-center gap-1 font-bold underline-offset-4 hover:underline"
                    href={createPhoneUrl()}
                  >
                    Telepon sekarang <span aria-hidden="true">→</span>
                  </a>
                }
                description="Hubungi kami langsung melalui telepon."
                label="Telepon"
                labelIcon={<PhoneIcon className="size-4" />}
                value={siteConfig.contact.phoneDisplay}
              />
              <ContactMethodCard
                action={
                  <a
                    aria-label="Kirim email konsultasi ke Prima Cooler melalui Gmail"
                    className="contact-link font-bold underline-offset-4 hover:underline"
                    href={createGmailComposeUrl(
                      emailContent.subject,
                      emailContent.body,
                    )}
                    {...externalLinkAttributes}
                  >
                    Kirim email via Gmail <span aria-hidden="true">→</span>
                  </a>
                }
                description="Untuk pertanyaan dan kebutuhan kerja sama."
                label="Email"
                value={siteConfig.contact.email}
              />
            </div>
          </div>

          <section
            className="contact-consultation-panel rounded-2xl border p-5 sm:p-8 lg:p-9"
            aria-labelledby="consultation-title"
          >
            <div className="relative z-10">
              <p className="contact-eyebrow text-sm font-extrabold uppercase tracking-wide">
                Mulai konsultasi
              </p>
              <h2
                id="consultation-title"
                className="mt-4 max-w-xl text-3xl font-black leading-tight tracking-[-0.04em] text-ink sm:text-4xl"
              >
                Peralatan apa yang bermasalah?
              </h2>
              <p className="mt-4 max-w-xl leading-7 text-muted">
                Pilih layanan di bawah. WhatsApp akan terbuka dengan pesan awal
                sesuai kebutuhan Anda.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {contactPageContent.equipment.map((equipment) => {
                  const href = createWhatsAppUrl(
                    createEquipmentConsultationMessage(equipment.name),
                  );

                  return (
                    <article
                      className="rounded-xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgb(19_35_58/0.03)]"
                      key={equipment.name}
                    >
                      <h3 className="text-lg font-extrabold tracking-[-0.03em] text-ink">
                        {equipment.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-muted">
                        {equipment.description}
                      </p>
                      {href ? (
                        <a
                          aria-label={`Konsultasi ${equipment.title} via WhatsApp`}
                          className="contact-link mt-3 inline-flex font-bold underline-offset-4 hover:underline"
                          href={href}
                          {...externalLinkAttributes}
                        >
                          Konsultasi <span aria-hidden="true">→</span>
                        </a>
                      ) : null}
                    </article>
                  );
                })}
              </div>
              <div className="contact-panel-note mt-6 border-t pt-5 text-sm leading-6 text-muted">
                <p>
                  Siapkan merek unit, keluhan, dan lokasi Anda agar tim kami
                  dapat membantu dengan lebih tepat.
                </p>
                <p className="mt-1">
                  Pesan baru terkirim setelah Anda menekan Kirim di WhatsApp.
                </p>
              </div>
            </div>
          </section>
        </div>
      </section>

      <section
        className="contact-coverage py-14 sm:py-20"
        aria-labelledby="coverage-title"
      >
        <div className="mx-auto grid w-[min(1120px,calc(100%-2rem))] items-start gap-9 sm:w-[min(1120px,calc(100%-3rem))] lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <p className="contact-eyebrow text-sm font-extrabold uppercase tracking-wide">
              Area layanan
            </p>
            <h2
              id="coverage-title"
              className="mt-4 max-w-xl text-3xl font-black leading-tight tracking-[-0.04em] text-ink sm:text-4xl"
            >
              Siap melayani Jabodetabek dan sekitarnya
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-muted">
              Teknisi datang ke lokasi Anda sesuai jadwal yang disepakati.
              Konfirmasikan jangkauan area Anda melalui WhatsApp.
            </p>
            <p className="mt-5 max-w-lg font-extrabold leading-7 text-ink">
              {contactPageContent.coverage.join(" • ")}
            </p>
            {areaUrl ? (
              <a
                aria-label="Tanyakan cakupan area layanan Prima Cooler via WhatsApp"
                className="contact-area-action mt-6 inline-flex min-h-11 items-center rounded-lg px-5 py-3 text-sm font-bold transition-colors"
                href={areaUrl}
                {...externalLinkAttributes}
              >
                Cek area saya <span aria-hidden="true">→</span>
              </a>
            ) : null}
          </div>
          <aside
            className="rounded-xl border border-line bg-surface p-6 sm:p-7"
            aria-labelledby="hours-title"
          >
            <h2
              id="hours-title"
              className="text-2xl font-black tracking-[-0.04em] text-ink"
            >
              Jam operasional
            </h2>
            <p className="mt-5 text-lg font-extrabold text-ink">
              {siteConfig.contact.operatingHours}
            </p>
            <p className="mt-5 leading-7 text-muted">
              Silakan hubungi kami pada jam operasional untuk konsultasi dan
              penjadwalan kunjungan.
            </p>
          </aside>
        </div>
      </section>

      <section
        className="bg-surface py-14 sm:py-20"
        aria-labelledby="consultation-flow-title"
      >
        <div className="mx-auto w-[min(1120px,calc(100%-2rem))] sm:w-[min(1120px,calc(100%-3rem))]">
          <p className="contact-eyebrow text-sm font-extrabold uppercase tracking-wide">
            Alur konsultasi
          </p>
          <h2
            id="consultation-flow-title"
            className="mt-4 max-w-2xl text-3xl font-black leading-tight tracking-[-0.04em] text-ink sm:text-4xl"
          >
            Sampaikan kebutuhan Anda, kami bantu dari awal
          </h2>
          <ol className="contact-process-list mt-8 grid gap-4 md:grid-cols-3">
            {contactPageContent.consultationSteps.map((step) => (
              <li
                className="contact-process-step border-t-4 p-6"
                key={step.number}
              >
                <p className="contact-process-marker">{step.number}</p>
                <h3 className="mt-5 text-xl font-extrabold tracking-[-0.03em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}

interface ContactMethodCardProps {
  action: ReactNode;
  description: string;
  label: string;
  labelIcon?: ReactNode;
  value: string;
  variant?: "whatsapp";
}

function ContactMethodCard({
  action,
  description,
  label,
  labelIcon,
  value,
  variant,
}: ContactMethodCardProps) {
  const isWhatsApp = variant === "whatsapp";

  return (
    <article
      className={`contact-method-card rounded-xl border p-5 ${isWhatsApp ? "contact-method-card--whatsapp" : ""}`}
    >
      <p
        className={`flex items-center gap-2 text-sm font-extrabold ${isWhatsApp ? "contact-whatsapp-link" : "contact-link"}`}
      >
        {labelIcon}
        {label}
      </p>
      <p className="mt-2 text-xl font-black tracking-[-0.03em] text-ink">
        {value}
      </p>
      <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
      <div className="mt-3">{action}</div>
    </article>
  );
}
