import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import lightLogo from "@/assets/images/logo/light.png";
import darkLogo from "@/assets/images/logo/dark.png";
import { getWhatsappUrl } from "@/lib/links";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { WhatsappIcon } from "@/components/sections/whatsapp-icon";
import { siteConfig } from "@/lib/config";

type HeaderPage = "home" | "kulkas" | "freezer";

interface HeaderProps {
  action?: ReactNode;
  activePage?: HeaderPage;
}

export const headerActionClassName =
  "inline-flex h-8 items-center gap-1 rounded-md bg-brand-green px-2 text-[9px] font-bold text-on-whatsapp shadow-sm hover:-translate-y-0.5 min-[640px]:px-2.5 lg:h-9 lg:gap-1.5 lg:px-3 lg:text-xs";

export function Header({ action, activePage = "home" }: HeaderProps) {
  const navItems = [
    {
      label: "Beranda",
      href: activePage === "home" ? "#beranda" : "/#beranda",
      page: "home",
    },
    { label: "Kulkas", href: "/kulkas", page: "kulkas" },
    {
      label: "Freezer",
      href: "/freezer",
      page: "freezer",
    },
    {
      label: "Chiller",
      href: activePage === "home" ? "#testimoni" : "#contact",
    },
    {
      label: "Kontak Kami",
      href: activePage === "home" ? "#kontak" : "#contact",
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 font-[Arial] backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between gap-2 px-3 min-[640px]:h-[58px] sm:px-6 lg:px-8">
        <Link
          href={activePage === "home" ? "#beranda" : "/#beranda"}
          aria-label="Prima Cooler, kembali ke beranda"
          className="shrink-0"
        >
          <Image
            src={lightLogo}
            alt="Prima Cooler"
            width={164}
            height={48}
            className="logo-light h-7 w-auto min-[640px]:h-8 lg:h-9"
            priority
          />
          <Image
            src={darkLogo}
            alt=""
            width={164}
            height={48}
            className="logo-dark h-7 w-auto min-[640px]:h-8 lg:h-9"
            priority
          />
        </Link>
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-2.5 min-[640px]:flex lg:gap-6"
        >
          {navItems.map(({ label, href, page }) => {
            const isCurrentPage = activePage !== "home" && page === activePage;

            return (
              <Link
                aria-current={isCurrentPage ? "page" : undefined}
                className={`whitespace-nowrap text-[9px] font-semibold hover:text-brand lg:text-xs ${isCurrentPage ? "text-[#0876bd]" : "text-muted"}`}
                href={href}
                key={label}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="flex shrink-0 items-center gap-1.5">
          <ThemeToggle className="grid size-9 shrink-0 place-items-center rounded-md border border-line bg-surface text-ink shadow-sm hover:border-brand min-[640px]:size-8 lg:size-9" />
          {action ?? (
            <a
              href={getWhatsappUrl(
                "Halo Prima Cooler, saya ingin konsultasi layanan.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={headerActionClassName}
              aria-label="Chat Prima Cooler melalui WhatsApp"
            >
              <WhatsappIcon className="size-3.5 shrink-0" />
              <span>{siteConfig.contact.whatsappDisplay}</span>
            </a>
          )}
        </div>
      </div>
      <nav
        aria-label="Navigasi seluler"
        className="mx-auto flex max-w-[1120px] gap-5 overflow-x-auto px-4 pb-3 text-xs font-semibold text-muted sm:px-6 min-[640px]:hidden"
      >
        {navItems.map(({ label, href, page }) => {
          const isCurrentPage = activePage !== "home" && page === activePage;

          return (
            <Link
              aria-current={isCurrentPage ? "page" : undefined}
              className={`shrink-0 hover:text-brand ${isCurrentPage ? "text-[#0876bd]" : ""}`}
              href={href}
              key={label}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
