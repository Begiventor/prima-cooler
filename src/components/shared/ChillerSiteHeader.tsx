import Link from "next/link";
import { ChillerBookingButton } from "@/components/sections/ChillerBookingButton";
import { getWhatsAppDisplayNumber } from "@/lib/whatsapp";

export function ChillerSiteHeader() {
  const whatsappDisplayNumber = getWhatsAppDisplayNumber();

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link aria-label="Prima Cooler, beranda" className="wordmark" href="/">
          <span className="wordmark__name">PrimaCooler</span>
          <span className="wordmark__tag">SERVICE PENDINGIN</span>
        </Link>
        <nav aria-label="Navigasi utama" className="site-nav">
          <Link href="/">Beranda</Link>
          <Link href="/chiller#jenis-chiller">Jenis Chiller</Link>
          <Link href="/chiller#keluhan">Keluhan</Link>
          <Link href="/chiller#proses">Cara Kerja</Link>
        </nav>
        <ChillerBookingButton
          label={
            whatsappDisplayNumber ? whatsappDisplayNumber : "Pesan Service"
          }
          variant="green"
        />
      </div>
    </header>
  );
}
