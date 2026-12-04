import Image from "next/image";
import lightLogo from "@/assets/images/logo/light.png";
import darkLogo from "@/assets/images/logo/dark.png";
import { siteConfig } from "@/lib/config";
import { getWhatsappUrl } from "@/lib/links";
import { homeContent } from "@/modules/home/content";

export function Footer() {
  return (
    <footer
      id="kontak"
      className="border-t border-line bg-surface-strong pb-24 pt-12"
    >
      <div className="mx-auto grid max-w-[1120px] gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Image
            src={lightLogo}
            alt="Prima Cooler"
            width={164}
            height={48}
            className="logo-light h-10 w-auto"
          />
          <Image
            src={darkLogo}
            alt=""
            width={164}
            height={48}
            className="logo-dark h-10 w-auto"
          />
          <p className="mt-5 max-w-sm leading-8 text-muted">
            {homeContent.footer.description}
          </p>
        </div>
        <nav aria-label="Layanan footer">
          <h2 className="font-black text-ink">Layanan</h2>
          <ul className="mt-5 grid gap-4 text-base text-muted">
            <li>
              <a className="hover:text-brand" href="#layanan">
                Service Kulkas
              </a>
            </li>
            <li>
              <a className="hover:text-brand" href="#layanan">
                Service Freezer
              </a>
            </li>
            <li>
              <a className="hover:text-brand" href="/chiller">
                Service Chiller
              </a>
            </li>
            <li>
              <a className="hover:text-brand" href="#area">
                Area Layanan
              </a>
            </li>
          </ul>
        </nav>
        <nav aria-label="Informasi perusahaan">
          <h2 className="font-black text-ink">Informasi</h2>
          <ul className="mt-5 grid gap-4 text-base text-muted">
            <li>
              <a className="hover:text-brand" href="#keunggulan">
                Tentang Kami
              </a>
            </li>
            <li>
              <a className="hover:text-brand" href="#testimoni">
                Testimoni
              </a>
            </li>
            <li>
              <a className="hover:text-brand" href="#area">
                Area Layanan
              </a>
            </li>
            <li>
              <a className="hover:text-brand" href="#kontak">
                Kontak Kami
              </a>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="font-black text-ink">Kontak</h2>
          <ul className="mt-5 grid gap-4 text-base text-muted">
            <li>
              <a
                href={getWhatsappUrl(
                  "Halo Prima Cooler, saya ingin menghubungi layanan.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand"
              >
                WhatsApp {siteConfig.contact.whatsappDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="hover:text-brand"
              >
                {siteConfig.contact.email}
              </a>
            </li>
            <li>{siteConfig.contact.operatingHours}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-7xl border-t border-line px-4 pt-8 text-base text-muted sm:px-6 lg:px-8">
        © {homeContent.copyrightYear} {siteConfig.brand}. Semua hak dilindungi.
      </div>
    </footer>
  );
}
