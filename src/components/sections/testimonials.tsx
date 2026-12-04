import { getWhatsappUrl } from "@/lib/links";
import { homeContent, testimonials } from "@/modules/home/content";
import { WhatsappIcon } from "@/components/sections/whatsapp-icon";

export function Testimonials() {
  return (
    <section
      id="testimoni"
      className="bg-surface py-10 sm:py-12 md:py-16 lg:pt-20 lg:pb-8"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
        <header className="text-center">
          <h2 className="text-[26px] font-black tracking-tight text-ink md:text-3xl">
            {homeContent.testimonials.title}
          </h2>
          <p className="mt-3 text-base text-muted">
            {homeContent.testimonials.subtitle}
          </p>
        </header>
        <div className="mt-7 grid gap-4 md:mt-9 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex min-h-52 flex-col rounded-xl border border-line bg-brand-soft p-5 shadow-sm md:p-6"
            >
              <div
                className="text-base tracking-wide text-gold"
                aria-label="5 bintang"
              >
                ★★★★★
              </div>
              <blockquote className="mt-3 flex-1 text-sm leading-6 text-muted">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3 border-t border-line pt-3">
                <span
                  className="grid size-11 place-items-center rounded-full bg-surface font-black text-brand"
                  aria-hidden="true"
                >
                  {testimonial.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </span>
                <span className="text-sm font-black text-ink">
                  {testimonial.name}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-8 text-center md:mt-10">
          <div
            className="flex items-baseline justify-center gap-2"
            aria-label={`Rating ${homeContent.testimonials.rating.score} dari ${homeContent.testimonials.rating.reviewCount} ulasan ${homeContent.testimonials.rating.source}`}
          >
            <strong className="text-2xl text-ink">
              {homeContent.testimonials.rating.score}
            </strong>
            <span className="text-base text-gold" aria-hidden="true">
              ★★★★★
            </span>
          </div>
          <p className="mt-1 text-[11px] text-muted">
            {homeContent.testimonials.ratingPrefix}{" "}
            <strong>
              {homeContent.testimonials.rating.reviewCount} ulasan
            </strong>{" "}
            {homeContent.testimonials.ratingDescription}
          </p>
          <a
            href={getWhatsappUrl(
              "Halo Prima Cooler, saya tertarik menggunakan layanan setelah membaca ulasan pelanggan.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-11 items-center gap-2 rounded-md bg-brand-green px-5 text-base font-bold text-on-whatsapp hover:-translate-y-0.5"
          >
            <WhatsappIcon className="size-4" />
            {homeContent.testimonials.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
