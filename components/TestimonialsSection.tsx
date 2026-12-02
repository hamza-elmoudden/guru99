import { CountryFlag, type FlagCode } from "@/components/CountryFlag";
import { MarqueeTrack } from "@/components/MarqueeTrack";
import { INTL_LOCALES } from "@/lib/i18n";
import { getI18n } from "@/lib/locale";
import { section, sectionEyebrow, sectionHeadCenter, sectionSubCenter, sectionTitle, surfaces, type Surface } from "@/lib/ui";

/** Countries shown as chips, in display order. */
const COUNTRIES: FlagCode[] = ["FR", "GB", "BE", "ES", "NL", "DE", "CH"];

/**
 * Reviewer data, in the same order as `ui.testimonials.items` in lib/i18n.ts
 * (the review text lives there so every locale stays in sync).
 * The first half fills the top row, the second half the bottom row.
 */
const REVIEWERS: { name: string; country: FlagCode; rating: number; months: number }[] = [
  { name: "Camille Dubois", country: "FR", rating: 5, months: 3 },
  { name: "James Whitfield", country: "GB", rating: 5, months: 12 },
  { name: "Lotte Peeters", country: "BE", rating: 5, months: 6 },
  { name: "Javier Morales", country: "ES", rating: 5, months: 3 },
  { name: "Daan de Vries", country: "NL", rating: 5, months: 12 },
  { name: "Lukas Becker", country: "DE", rating: 5, months: 6 },
  { name: "Nina Keller", country: "CH", rating: 5, months: 12 },
  { name: "Antoine Lefèvre", country: "FR", rating: 5, months: 12 },
  { name: "Olivia Bennett", country: "GB", rating: 4, months: 1 },
  { name: "Thomas Janssens", country: "BE", rating: 4, months: 12 },
  { name: "Lucía Fernández", country: "ES", rating: 5, months: 6 },
  { name: "Sanne Bakker", country: "NL", rating: 5, months: 3 },
  { name: "Anna Schmidt", country: "DE", rating: 4, months: 12 },
  { name: "Marco Brunner", country: "CH", rating: 5, months: 6 },
];

const fill = (template: string, n: number | string) => template.replaceAll("{n}", String(n));

function initials(name: string) {
  const parts = name.split(" ");
  return (parts[0][0] + (parts.at(-1)?.[0] ?? "")).toUpperCase();
}

function Stars({ value, label, className = "size-4" }: { value: number; label: string; className?: string }) {
  return (
    <div role="img" aria-label={label} className="flex gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className={`${className} ${i < Math.round(value) ? "fill-accent text-accent" : "fill-none text-accent"}`}
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M10 1.8l2.5 5.1 5.6.8-4 4 .9 5.6-5-2.6-5 2.6.9-5.6-4-4 5.6-.8z" />
        </svg>
      ))}
    </div>
  );
}

type Card = (typeof REVIEWERS)[number] & { text: string; countryName: string };

function ReviewCard({ c, planLabel, ratingLabel }: { c: Card; planLabel: string; ratingLabel: string }) {
  return (
    <li
      className="flex w-[340px] shrink-0 flex-col rounded-2xl border border-line-strong bg-panel p-6 shadow-card transition duration-200 ease-out hover:-translate-y-0.5 hover:border-line-bold hover:bg-elevated hover:shadow-card-hover max-[480px]:w-[290px] max-[480px]:p-5"
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <Stars value={c.rating} label={ratingLabel} />
        <span className="rounded-full border border-secondary/20 bg-badge-bg px-2.5 py-0.5 text-[0.7rem] font-semibold whitespace-nowrap text-badge-fg">
          {planLabel}
        </span>
      </div>
      <blockquote className="mb-6 flex-1 text-[0.95rem] leading-[1.7] text-fg">“{c.text}”</blockquote>
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-dark text-[0.9rem] font-bold text-white ring-1 ring-white/10"
        >
          {initials(c.name)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-[0.95rem] font-semibold text-heading">{c.name}</p>
          <p className="flex items-center gap-1.5 text-[0.8rem] text-muted">
            <CountryFlag code={c.country} className="h-3 w-4.5 shrink-0 rounded-[2px]" />
            <span className="truncate">{c.countryName}</span>
          </p>
        </div>
      </div>
    </li>
  );
}

function Row({ cards, reverse, ...labels }: { cards: Card[]; reverse?: boolean; plan: string; rating: string }) {
  return (
    <div className="overflow-hidden mask-[linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      {/* Each review is rendered once; MarqueeTrack adds the hidden copy for the loop in the browser. */}
      <MarqueeTrack
        as="ul"
        className={`flex w-max gap-6 py-2 hover:[animation-play-state:paused] motion-reduce:animate-none! ${
          reverse ? "data-ready:animate-[scroll-rtl_70s_linear_infinite]" : "data-ready:animate-[scroll-ltr_60s_linear_infinite]"
        }`}
      >
        {cards.map((c) => (
          <ReviewCard
            key={c.name}
            c={c}
            planLabel={fill(labels.plan, c.months)}
            ratingLabel={fill(labels.rating, c.rating)}
          />
        ))}
      </MarqueeTrack>
    </div>
  );
}

/** Customer reviews (home page, before the plans): rating summary, country chips and two marquee rows. */
export async function TestimonialsSection({ id = "reviews", surface = "warm" }: { id?: string; surface?: Surface }) {
  const { locale, ui } = await getI18n();
  const t = ui.testimonials;
  const intl = INTL_LOCALES[locale];
  const regions = new Intl.DisplayNames([intl], { type: "region" });
  const country = (code: FlagCode) => regions.of(code) ?? code;
  const headingId = `${id}-title`;

  const cards: Card[] = REVIEWERS.map((r, i) => ({ ...r, text: t.items[i] ?? "", countryName: country(r.country) }));
  const half = Math.ceil(cards.length / 2);
  const average = REVIEWERS.reduce((sum, r) => sum + r.rating, 0) / REVIEWERS.length;
  const averageText = new Intl.NumberFormat(intl, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(average);

  return (
    <section id={id} aria-labelledby={headingId} className={`${section} ${surfaces[surface]} relative px-0! md:px-0!`}>
      <div className={`${sectionHeadCenter} max-w-[760px] px-6 max-[480px]:px-4`}>
        <p className={sectionEyebrow}>{t.label}</p>
        <h2 id={headingId} className={sectionTitle}>
          {t.title}
        </h2>
        <p className={sectionSubCenter}>{t.sub}</p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          <div className="flex items-center gap-3">
            <span className="text-[2.4rem] leading-none font-bold text-heading">{averageText}</span>
            <div className="text-left">
              <Stars value={average} label={fill(t.rating, averageText)} />
              <p className="mt-1 text-[0.8rem] text-muted">{t.averageRating}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[2.4rem] leading-none font-bold text-heading">{COUNTRIES.length}</span>
            <span className="text-[0.8rem] text-muted">{t.countries}</span>
          </div>
        </div>

        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {COUNTRIES.map((code) => (
            <li
              key={code}
              className="flex items-center gap-2 rounded-full border border-line bg-panel px-3.5 py-1.5 text-[0.8rem] font-medium text-fg shadow-card"
            >
              <CountryFlag code={code} className="h-3 w-4.5 rounded-[2px]" />
              {country(code)}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-6">
        <Row cards={cards.slice(0, half)} plan={t.plan} rating={t.rating} />
        <Row cards={cards.slice(half)} plan={t.plan} rating={t.rating} reverse />
      </div>
    </section>
  );
}
