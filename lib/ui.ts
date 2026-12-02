/**
 * Tailwind class strings shared by several components. Kept in one place so the
 * design stays consistent; Tailwind picks the classes up because it scans this file.
 *
 * Colours are semantic tokens from app/globals.css (bg / panel / fg / heading / muted /
 * line / primary / secondary / accent …), mapped onto the brand variables (--bg-main,
 * --text-heading, --btn-primary-bg …), so every string here also works inside a
 * `surface-warm` / `surface-dark` section. Gradient rules: hero canvases use
 * `bg-gradient-primary` under a `bg-hero-scrim`; `btn-gradient` / `btn-accent` /
 * `border-gradient-secondary` mark the few selected actions and the featured card;
 * section canvases get a soft layered wash (`bg-section-*`); everything else is flat colour. No hex values belong here.
 */

// Layout
export const container = "mx-auto w-full max-w-[1200px]";
export const section = "px-6 py-24 md:px-8 max-[480px]:px-4 max-[480px]:py-16";
export const sectionTop = "px-6 pt-16 pb-24 md:px-8 max-[480px]:px-4 max-[480px]:pt-10 max-[480px]:pb-16";
export const sectionHeadCenter = "mx-auto mb-16 max-w-[680px] text-center max-[480px]:mb-12";
export const emptyNote = "py-8 text-center text-muted";

/**
 * Section backgrounds. Neighbouring sections must use different surfaces, so the
 * reusable sections take a `surface` prop (their default suits the home page order).
 */
export const surfaces = {
  main: "bg-bg bg-section-main", // --bg-main navy, faint indigo glow
  warm: "surface-warm bg-bg bg-section-warm", // --bg-secondary slate, indigo/violet glows
  tint: "surface-tint bg-bg bg-section-tint", // --bg-main navy, violet glow from below
} as const;
export type Surface = keyof typeof surfaces;

/** Anchor on the contact page that switches the contact form into "free 24h trial" mode (see ContactForm). */
export const FREE_TRIAL_HASH = "free-trial";

// Section typography
export const sectionLabel =
  "mb-5 inline-flex items-center gap-2 rounded-full border border-secondary/20 bg-badge-bg px-3 py-1 text-[0.75rem] font-semibold tracking-[0.02em] text-badge-fg before:size-1.5 before:rounded-full before:bg-secondary before:content-['']";
/** Small uppercase line above a section title. */
export const sectionEyebrow = "mb-4 text-xs font-semibold tracking-[0.18em] text-secondary uppercase";
export const sectionTitle =
  "mb-5 text-[clamp(1.85rem,3.8vw,3rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance text-gradient-heading";
/** Card / block title: the primary heading colour. */
export const cardTitle = "font-semibold tracking-[-0.015em] text-heading";
export const sectionSub = "max-w-[560px] text-[1.05rem] leading-[1.6] whitespace-pre-line text-muted";
export const sectionSubCenter = `${sectionSub} mx-auto`;
export const proseText = "text-base leading-[1.8] whitespace-pre-line text-fg";
export const backLink =
  "mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-heading";

// Buttons
const btnBase =
  "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-5 text-[0.95rem] font-semibold whitespace-nowrap transition duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-wait disabled:opacity-60";
/** Primary action: indigo→violet gradient, white label. */
export const btnPrimary = `${btnBase} btn-gradient shadow-btn-gradient hover:-translate-y-0.5 hover:shadow-btn-gradient-hover active:translate-y-px`;
/** Gradient action (dark accent gradient) — for selected / featured actions only. */
export const btnGradient = `${btnBase} btn-gradient shadow-btn-gradient hover:-translate-y-0.5 hover:shadow-btn-gradient-hover active:translate-y-px`;
/** Warm gradient action (light half of --gradient-secondary) for dark backgrounds (hero, CTA panels). */
export const btnAccent = `${btnBase} btn-accent font-semibold shadow-btn-accent hover:-translate-y-0.5 hover:shadow-btn-accent-hover active:translate-y-px`;
/** Ghost secondary action: hairline border, subtle fill on hover. */
export const btnOutline = `${btnBase} border border-outline bg-white/[0.03] text-heading hover:-translate-y-0.5 hover:border-line-bold hover:bg-white/[0.08] active:translate-y-px`;
export const btnLarge = "h-12 px-6 text-base";

// Cards
/** Cards: --bg-card (white; cream on wheat sections) with --border-primary. */
export const card = "rounded-2xl border border-line-strong bg-panel shadow-card";
export const cardPad = "p-8 max-[480px]:p-5";
export const infoCard =
  "flex items-center gap-4 rounded-xl border border-line-strong bg-panel px-5 py-4 shadow-card transition duration-200 ease-out";
/** Card hover: lift, --border-strong, subtle green tint. */
export const cardHover = "hover:-translate-y-1 hover:border-line-bold hover:bg-elevated hover:shadow-card-hover";
export const infoCardHover = "hover:-translate-y-0.5 hover:border-line-bold hover:bg-elevated hover:shadow-card-hover";
export const featureIcon =
  "flex size-10 min-w-10 items-center justify-center rounded-lg border border-secondary/20 bg-badge-bg text-[1.05rem] text-secondary";
export const cardPrice = "text-[2.75rem] leading-none font-extrabold tracking-[-0.04em] text-heading";
export const cardOldPrice = "text-[0.9rem] text-subtle";
export const cardSave =
  "ml-2 inline-block rounded-md border border-accent/40 bg-accent/15 px-1.5 py-0.5 text-[0.72rem] font-semibold text-accent-ink";
export const chip =
  "inline-block rounded-md border border-current/30 bg-current/8 px-2 py-0.5 text-[0.72rem] font-semibold text-secondary";

// Forms
export const formCard = `${card} ${cardPad}`;
export const formGrid = "grid gap-5";
export const fieldLabel = "mb-2 block text-[0.82rem] font-medium text-muted";
const fieldBase =
  "h-11 rounded-xl border border-line-strong bg-panel text-[0.95rem] text-fg transition duration-200 placeholder:text-subtle/80 hover:border-line-bold/70 focus:border-line-bold focus:ring-3 focus:ring-secondary/20 focus:outline-none disabled:cursor-not-allowed disabled:bg-elevated disabled:opacity-70";
export const fieldInput = `${fieldBase} w-full px-3.5`;
export const fieldTextarea = `${fieldInput} h-auto min-h-35 resize-y py-3`;
/** Fixed-width country-code select that sits left of the phone input. */
export const fieldSelect = `${fieldBase} w-[6.5rem] shrink-0 cursor-pointer px-2`;
export const honeypot = "absolute -left-[10000px] size-px overflow-hidden";
const formMsg = "rounded-lg border px-4 py-3 text-[0.9rem] leading-[1.6]";
export const formMsgOk = `${formMsg} border-secondary/30 bg-badge-bg text-badge-fg`;
export const formMsgErr = `${formMsg} border-danger/35 bg-danger/8 text-danger`;
