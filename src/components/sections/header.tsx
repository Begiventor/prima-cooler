"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { createPortal } from "react-dom";
import lightLogo from "@/assets/images/logo/light.png";
import darkLogo from "@/assets/images/logo/dark.png";
import { getWhatsappUrl } from "@/lib/links";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { WhatsappIcon } from "@/components/sections/whatsapp-icon";
import { siteConfig } from "@/lib/config";

type HeaderPage = "home" | "kulkas" | "freezer" | "chiller" | "kontak";

interface HeaderProps {
  action?: ReactNode;
  activePage?: HeaderPage;
}

export const headerActionClassName =
  "inline-flex h-8 items-center gap-1 rounded-md bg-brand-green px-2 text-sm font-bold text-on-whatsapp shadow-sm hover:-translate-y-0.5 min-[640px]:px-2.5 lg:h-9 lg:gap-1.5 lg:px-3 lg:text-sm";

export function Header({ action, activePage = "home" }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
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
      href: "/chiller",
      page: "chiller",
    },
    {
      label: "Kontak Kami",
      href: "/kontak-kami",
      page: "kontak",
    },
  ];

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const menuButton = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawerRef.current?.querySelector<HTMLButtonElement>("button")?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) {
        return;
      }

      const focusableElements = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      menuButton?.focus();
    };
  }, [mobileOpen]);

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
                className={`whitespace-nowrap text-sm font-semibold hover:text-brand lg:text-sm ${isCurrentPage ? "text-[#0876bd]" : "text-muted"}`}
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
          <button
            type="button"
            aria-label="Buka menu navigasi"
            aria-expanded={mobileOpen}
            aria-haspopup="dialog"
            ref={menuButtonRef}
            onClick={() => setMobileOpen(true)}
            className="grid size-9 shrink-0 place-items-center rounded-md border border-line bg-surface text-ink shadow-sm hover:border-brand min-[640px]:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
      {mobileOpen
        ? createPortal(
            <div className="fixed inset-0 z-[100] min-[640px]:hidden">
              <button
                type="button"
                aria-label="Tutup menu dengan latar belakang"
                className="absolute inset-0 size-full cursor-default border-0 bg-black/70"
                onClick={() => setMobileOpen(false)}
              />
              <aside
                aria-labelledby="mobile-menu-heading"
                aria-modal="true"
                className="absolute right-0 top-0 h-dvh w-[min(20rem,90vw)] border-l border-line bg-surface p-4 text-ink shadow-2xl"
                ref={drawerRef}
                role="dialog"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h2
                    className="text-sm font-bold text-ink"
                    id="mobile-menu-heading"
                  >
                    Menu
                  </h2>
                  <button
                    type="button"
                    aria-label="Tutup menu navigasi"
                    onClick={() => setMobileOpen(false)}
                    className="grid size-11 place-items-center rounded-md border border-line text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="size-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
                <nav
                  aria-label="Navigasi seluler"
                  className="flex flex-col gap-1 text-sm font-semibold"
                >
                  {navItems.map(({ label, href, page }) => {
                    const isCurrentPage = page === activePage;
                    return (
                      <Link
                        aria-current={isCurrentPage ? "page" : undefined}
                        className={`flex min-h-11 w-full items-center rounded-md border-l-2 px-3 text-ink transition-colors hover:bg-surface-strong hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${isCurrentPage ? "border-brand bg-surface-strong font-bold text-brand" : "border-transparent"}`}
                        href={href}
                        key={label}
                        onClick={() => setMobileOpen(false)}
                      >
                        {label}
                      </Link>
                    );
                  })}
                </nav>
              </aside>
            </div>,
            document.body,
          )
        : null}
    </header>
  );
}
