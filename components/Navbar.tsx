"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { LANGUAGE_NAMES, LOCALE_COOKIE, LOCALES, switchLocalePath, type Locale, type SlugPaths } from "@/lib/i18n";
import type { NavItem } from "@/lib/site";
import { CountryFlag, type FlagCode } from "./CountryFlag";
import { Logo } from "./Logo";

const navCta =
  "btn-gradient inline-flex items-center justify-center rounded-lg font-medium shadow-btn-gradient transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-btn-gradient-hover";

type Props = {
  items: NavItem[];
  locale: Locale;
  slugPaths: SlugPaths;
  homeHref: string;
  ctaHref: string;
  ctaLabel: string;
  menuLabel: string;
  languageLabel: string;
};

/** Flag shown for each site language (nl is Flemish, so Belgium). */
const LOCALE_FLAGS: Record<Locale, FlagCode> = { en: "GB", fr: "FR", nl: "BE", de: "DE" };

function LanguageSwitch({
  locale,
  pathname,
  slugPaths,
  label,
  mobile = false,
}: {
  locale: Locale;
  pathname: string;
  slugPaths: SlugPaths;
  label: string;
  mobile?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        className={`group flex cursor-pointer items-center gap-2 rounded-lg border border-line bg-panel font-semibold tracking-[0.04em] text-heading transition-colors duration-200 hover:border-line-strong hover:bg-elevated ${
          mobile ? "h-10 px-2.5 text-[0.8rem]" : "h-9 px-2.5 text-[0.75rem]"
        }`}
        aria-label={`${label}: ${LANGUAGE_NAMES[locale]}`}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
      >
        <CountryFlag code={LOCALE_FLAGS[locale]} className="h-3.5 w-5 shrink-0 rounded-[3px]" />
        <span>{locale.toUpperCase()}</span>
        <svg
          viewBox="0 0 12 12"
          className="size-2.5 text-subtle transition-transform duration-200 group-aria-expanded:rotate-180"
          aria-hidden
        >
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <ul
        id={menuId}
        aria-label={label}
        className={`absolute right-0 top-[calc(100%+8px)] z-110 min-w-44 flex-col gap-0.5 rounded-xl border border-line bg-panel/97 p-1.5 shadow-float backdrop-blur-xl ${
          open ? "flex" : "hidden"
        }`}
      >
        {LOCALES.map((l) => (
          <li key={l}>
            <Link
              href={switchLocalePath(pathname, l, slugPaths)}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-[0.88rem] font-medium text-muted transition-colors duration-200 hover:bg-elevated hover:text-heading aria-[current=true]:bg-badge-bg aria-[current=true]:text-badge-fg"
              hrefLang={l}
              lang={l}
              aria-current={l === locale ? "true" : undefined}
              onClick={() => {
                document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
                setOpen(false);
              }}
            >
              <CountryFlag code={LOCALE_FLAGS[l]} className="h-3.5 w-5 shrink-0 rounded-[3px]" />
              <span className="flex-1">{LANGUAGE_NAMES[l]}</span>
              <span className="text-[0.7rem] font-semibold tracking-[0.04em] text-subtle">{l.toUpperCase()}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Navbar({ items, locale, slugPaths, homeHref, ctaHref, ctaLabel, menuLabel, languageLabel }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const isActive = (href: string) =>
    href === homeHref ? pathname === homeHref : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-100">
      <nav
        className={`relative z-100 flex h-[calc(var(--nav-h)+env(safe-area-inset-top,0px))] items-center justify-between border-b px-8 pt-[env(safe-area-inset-top,0px)] backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 max-md:px-4 ${
          scrolled || open ? "border-line bg-bg/90 shadow-nav" : "border-transparent bg-bg/75"
        }`}
      >
        <Logo href={homeHref} />

        <div className="max-md:hidden">
          <ul className="flex items-center gap-1">
            {items.map((item) => (
              <li key={item.href + item.label}>
                <Link
                  href={item.href}
                  className="relative rounded-md px-3 py-1.5 text-[0.88rem] font-medium text-muted transition-colors duration-200 hover:bg-secondary/8 hover:text-heading aria-[current=page]:text-heading aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-3 aria-[current=page]:after:-bottom-px aria-[current=page]:after:h-0.5 aria-[current=page]:after:rounded-full aria-[current=page]:after:bg-gradient-secondary aria-[current=page]:after:content-['']"
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-3 max-md:hidden">
          <LanguageSwitch locale={locale} pathname={pathname} slugPaths={slugPaths} label={languageLabel} />
          <Link href={ctaHref} className={`${navCta} h-9 px-4 text-[0.88rem]`}>
            {ctaLabel}
          </Link>
        </div>

        <div className="hidden items-center gap-3 max-md:flex">
        <LanguageSwitch locale={locale} pathname={pathname} slugPaths={slugPaths} label={languageLabel} mobile />
        <button
          type="button"
          className="group flex size-10 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-lg border border-line bg-panel transition-colors hover:border-line-strong"
          aria-label={menuLabel}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-[1.5px] w-[18px] rounded-xs bg-heading transition duration-300 group-aria-expanded:translate-y-[6.5px] group-aria-expanded:rotate-45" />
          <span className="block h-[1.5px] w-[18px] rounded-xs bg-heading transition duration-300 group-aria-expanded:opacity-0" />
          <span className="block h-[1.5px] w-[18px] rounded-xs bg-heading transition duration-300 group-aria-expanded:-translate-y-[6.5px] group-aria-expanded:-rotate-45" />
        </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full z-99 flex-col gap-1 border-b border-line bg-bg/97 px-4 pt-3 pb-6 shadow-float backdrop-blur-xl md:hidden ${
          open ? "flex" : "hidden"
        }`}
      >
        {items.map((item) => (
          <Link
            key={item.href + item.label}
            href={item.href}
            className="rounded-lg px-3 py-3 text-base font-medium text-muted transition-colors hover:bg-elevated hover:text-heading aria-[current=page]:bg-badge-bg aria-[current=page]:text-badge-fg"
            aria-current={isActive(item.href) ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <Link
          href={ctaHref}
          className={`${navCta} mt-3 h-11 w-full px-5 text-base`}
          onClick={() => setOpen(false)}>
          {ctaLabel}
        </Link>
      </div>
    </header>
  );
}
