import Image from "next/image";
import samsungLogo from "@/assets/icons/logo/samsung.png";
import lgLogo from "@/assets/icons/logo/lg.png";
import sharpLogo from "@/assets/icons/logo/sharp.png";
import panasonicLogo from "@/assets/icons/logo/panasonic.png";
import electroluxLogo from "@/assets/icons/logo/electrolux.png";
import polytronLogo from "@/assets/icons/logo/polytron.png";
import toshibaLogo from "@/assets/icons/logo/toshiba.png";
import sankenLogo from "@/assets/icons/logo/sanken.png";
import hitachiLogo from "@/assets/icons/logo/hitachi.png";
import modenaLogo from "@/assets/icons/logo/modena.png";
import bekoLogo from "@/assets/icons/logo/beko.png";
import geaLogo from "@/assets/icons/logo/gea.png";
import { brands, homeContent } from "@/modules/home/content";

const logoImports = {
  samsung: samsungLogo,
  lg: lgLogo,
  sharp: sharpLogo,
  panasonic: panasonicLogo,
  electrolux: electroluxLogo,
  polytron: polytronLogo,
  toshiba: toshibaLogo,
  sanken: sankenLogo,
  hitachi: hitachiLogo,
  modena: modenaLogo,
  beko: bekoLogo,
  gea: geaLogo,
} as const;

export function Brands() {
  return (
    <section className="bg-surface-strong py-9 sm:py-10 md:py-16 lg:py-32">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[9px] font-bold uppercase tracking-[0.18em] text-brand">
          Berbagai Merek
        </p>
        <h2 className="mt-2 text-center text-[26px] font-black tracking-tight text-ink md:text-3xl">
          {homeContent.brands.title}
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-xs text-muted">
          Teknisi kami menangani berbagai merek peralatan pendingin dengan
          pengalaman dan komponen terpercaya.
        </p>
        <div className="mt-6 grid grid-cols-3 gap-4 md:mt-10 sm:grid-cols-4 lg:grid-cols-6">
          {brands.map((brand) => (
            <div
              key={brand}
              className="grid min-h-24 place-items-center rounded-md border border-logo-card-line bg-logo-card px-3 md:min-h-28"
            >
              <Image
                src={logoImports[brand]}
                alt={`Logo ${brand}`}
                width={logoImports[brand].width}
                height={logoImports[brand].height}
                sizes="122px"
                loading="lazy"
                style={{ height: "auto" }}
                className="max-h-9 w-auto max-w-full object-contain md:max-h-10"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
