import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { isConfiguredBusinessValue } from "@/lib/seo";
import { getWhatsAppDisplayNumber } from "@/lib/whatsapp";

const copyrightYear = new Date().getFullYear();

export function ChillerSiteFooter() {
  const whatsappDisplayNumber = getWhatsAppDisplayNumber();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Link
            aria-label="Prima Cooler, beranda"
            className="wordmark"
            href="/"
          >
            <span className="wordmark__name">PrimaCooler</span>
            <span className="wordmark__tag">SERVICE PENDINGIN</span>
          </Link>
          <p>
            Informasi layanan perbaikan chiller dan showcase untuk kebutuhan
            usaha.
          </p>
        </div>
        <div>
          <h2 className="site-footer__heading">Layanan</h2>
          <Link href="/chiller">Service Chiller</Link>
          <Link href="/chiller#jenis-chiller">Jenis Chiller</Link>
        </div>
        <div>
          <h2 className="site-footer__heading">Informasi</h2>
          <Link href="/chiller">Tentang Prima Cooler</Link>
          <Link href="/chiller#proses">Cara Kerja</Link>
        </div>
        <div>
          <h2 className="site-footer__heading">Hubungi Kami</h2>
          {whatsappDisplayNumber ? (
            <p>WhatsApp: {whatsappDisplayNumber}</p>
          ) : (
            <p>Gunakan tombol Pesan Service untuk konsultasi.</p>
          )}
          {isConfiguredBusinessValue(siteConfig.contact.email) ? (
            <a href={`mailto:${siteConfig.contact.email}`}>
              {siteConfig.contact.email}
            </a>
          ) : null}
          {isConfiguredBusinessValue(siteConfig.contact.operatingHours) ? (
            <p>{siteConfig.contact.operatingHours}</p>
          ) : null}
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>
          &copy; {copyrightYear} {siteConfig.brand}. Hak cipta dilindungi.
        </span>
        {isConfiguredBusinessValue(siteConfig.contact.address) ? (
          <span>{siteConfig.contact.address}</span>
        ) : null}
      </div>
    </footer>
  );
}
