"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IconArrowRight, IconClose } from "@/components/Icons";
import type { Dict } from "@/lib/i18n";
import { btnAccent } from "@/lib/ui";

const STORAGE_KEY = "free-trial-popup-dismissed";
const SHOW_DELAY_MS = 4000;
/** After "No thanks" / close, stay hidden this long. */
const SNOOZE_MS = 3 * 24 * 60 * 60 * 1000;

type Props = { href: string; labels: Dict["trial"] };

/** Card that slides in a few seconds after a visitor lands, offering the free 24h trial (links to the contact form). */
export function FreeTrialPopup({ href, labels }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // No need to offer the trial on the page that already holds the trial form.
  const onContact = /\/contact\/?$/.test(pathname);

  useEffect(() => {
    if (onContact) return;
    try {
      const dismissed = Number(localStorage.getItem(STORAGE_KEY));
      if (dismissed && Date.now() - dismissed < SNOOZE_MS) return;
    } catch {
      // Storage blocked (private mode): just show it.
    }
    const id = window.setTimeout(() => setOpen(true), SHOW_DELAY_MS);
    return () => window.clearTimeout(id);
  }, [onContact]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && dismiss();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function dismiss() {
    setOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {}
  }

  const visible = open && !onContact;

  return (
    <aside
      aria-labelledby="free-trial-popup-title"
      aria-hidden={!visible}
      inert={!visible}
      className={`fixed bottom-24 left-6 z-95 w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line-strong bg-panel shadow-float transition duration-500 motion-reduce:transition-none max-md:bottom-20 max-md:left-4 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-primary" />
      <button
        type="button"
        onClick={dismiss}
        aria-label={labels.close}
        title={labels.close}
        className="absolute top-3 right-3 grid size-8 cursor-pointer place-items-center rounded-full text-muted transition hover:bg-elevated hover:text-heading"
      >
        <IconClose size={16} />
      </button>

      <div className="p-6 pt-7">
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-badge-bg px-3 py-1 text-[0.72rem] font-semibold tracking-[0.06em] text-badge-text uppercase">
          <span aria-hidden>🎁</span> {labels.popupBadge}
        </span>
        <h2 id="free-trial-popup-title" className="mb-2 pr-6 text-[1.2rem] leading-tight font-bold tracking-[-0.02em] text-heading">
          {labels.title}
        </h2>
        <p className="mb-5 text-[0.9rem] leading-[1.6] text-muted">{labels.sub}</p>
        <div className="flex flex-wrap items-center gap-3">
          <Link href={href} onClick={dismiss} className={`${btnAccent} flex-1 whitespace-nowrap`}>
            {labels.cta}
            <IconArrowRight size={15} />
          </Link>
          <button type="button" onClick={dismiss} className="cursor-pointer text-[0.85rem] text-muted underline-offset-4 hover:text-heading hover:underline">
            {labels.later}
          </button>
        </div>
      </div>
    </aside>
  );
}
