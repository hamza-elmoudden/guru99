import { CommentForm } from "@/components/CommentForm";
import { CountryFlag, hasFlag } from "@/components/CountryFlag";
import { MarqueeTrack } from "@/components/MarqueeTrack";
import { getComments, getPlans } from "@/lib/data";
import { INTL_LOCALES, t as tr } from "@/lib/i18n";
import { getI18n } from "@/lib/locale";
import { countryCode, PHONE_COUNTRIES } from "@/lib/phone";
import { section, sectionEyebrow, sectionHeadCenter, sectionSubCenter, sectionTitle, surfaces, type Surface } from "@/lib/ui";

/** Below this many reviews the scrolling rows would show gaps, so the cards are laid out statically. */
const MARQUEE_MIN = 10;

const fill = (template: string, n: number | string) => template.replaceAll("{n}", String(n));

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return (parts[0].charAt(0) + (parts.length > 1 ? parts[parts.length - 1].charAt(0) : "")).toUpperCase();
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

type Card = { id: string; name: string; code: string; countryName: string; rating: number; text: string; plan: string };

function ReviewCard({ c, ratingLabel }: { c: Card; ratingLabel: string }) {
  return (
    <li
      className="flex w-[340px] shrink-0 flex-col rounded-2xl border border-line-strong bg-panel p-6 shadow-card transition duration-200 ease-out hover:-translate-y-0.5 hover:border-line-bold hover:bg-elevated hover:shadow-card-hover max-[480px]:w-[290px] max-[480px]:p-5"
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <Stars value={c.rating} label={ratingLabel} />
        {c.plan && (
          <span className="truncate rounded-full border border-secondary/20 bg-badge-bg px-2.5 py-0.5 text-[0.7rem] font-semibold text-badge-fg">
            {c.plan}
          </span>
        )}
      </div>
      <blockquote className="mb-6 flex-1 text-[0.95rem] break-words whitespace-pre-line leading-[1.7] text-fg">“{c.text}”</blockquote>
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
            {hasFlag(c.code) && <CountryFlag code={c.code} className="h-3 w-4.5 shrink-0 rounded-[2px]" />}
            <span className="truncate">{c.countryName}</span>
          </p>
        </div>
      </div>
    </li>
  );
}

function Row({ cards, reverse, rating }: { cards: Card[]; reverse?: boolean; rating: string }) {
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
          <ReviewCard key={c.id} c={c} ratingLabel={fill(rating, c.rating)} />
        ))}
      </MarqueeTrack>
    </div>
  );
}

/**
 * Visitor reviews from Sanity (home, plan, blog, contact and FAQ pages): rating summary, country chips,
 * the review cards and the form to add one. With `planId`, only that plan's reviews are shown and the plan
 * is preselected in the form.
 */
export async function TestimonialsSection({ id = "reviews", surface = "warm", planId }: { id?: string; surface?: Surface; planId?: string }) {
  const [{ locale, ui }, data, plans] = await Promise.all([getI18n(), getComments(planId), getPlans()]);
  const t = ui.testimonials;
  const intl = INTL_LOCALES[locale];
  const regions = new Intl.DisplayNames([intl], { type: "region" });
  // Sanity stores the English country name; show it translated, or as typed if it isn't in the list.
  const country = (value: string) => {
    const code = countryCode(value);
    return (code && regions.of(code)) || value;
  };
  const headingId = `${id}-title`;

  const cards: Card[] = data.comments.map((c) => ({
    id: c._id,
    name: c.fullname ?? "",
    code: countryCode(c.country ?? "") ?? "",
    countryName: country(c.country ?? ""),
    rating: c.stars ?? 5,
    text: c.comment ?? "",
    plan: tr(c.planTitle, locale),
  }));
  // Keyed by code so "Belgium" and "BE" count once.
  const countries = [...new Set(data.countries.filter((c): c is string => Boolean(c)).map((c) => countryCode(c) ?? c))];
  const average = data.average ?? 0;
  const averageText = new Intl.NumberFormat(intl, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(average);
  const half = Math.ceil(cards.length / 2);

  const countryOptions = PHONE_COUNTRIES.map((c) => ({ value: c.iso, label: country(c.iso) })).sort((a, b) =>
    a.label.localeCompare(b.label, intl),
  );
  const planOptions = plans.map((p) => ({ value: p._id, label: tr(p.title, locale) }));

  return (
    <section id={id} aria-labelledby={headingId} className={`${section} ${surfaces[surface]} relative px-0! md:px-0!`}>
      <div className={`${sectionHeadCenter} max-w-[760px] px-6 max-[480px]:px-4`}>
        <p className={sectionEyebrow}>{t.label}</p>
        <h2 id={headingId} className={sectionTitle}>
          {t.title}
        </h2>
        <p className={sectionSubCenter}>{data.total ? t.sub : t.empty}</p>

        {data.total > 0 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            <div className="flex items-center gap-3">
              <span className="text-[2.4rem] leading-none font-bold text-heading">{averageText}</span>
              <div className="text-left">
                <Stars value={average} label={fill(t.rating, averageText)} />
                <p className="mt-1 text-[0.8rem] text-muted">{t.averageRating}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[2.4rem] leading-none font-bold text-heading">{countries.length}</span>
              <span className="text-[0.8rem] text-muted">{t.countries}</span>
            </div>
          </div>
        )}

        {countries.length > 0 && (
          <ul className="mt-8 flex flex-wrap justify-center gap-2">
            {countries.map((value) => (
              <li
                key={value}
                className="flex items-center gap-2 rounded-full border border-line bg-panel px-3.5 py-1.5 text-[0.8rem] font-medium text-fg shadow-card"
              >
                {hasFlag(value) && <CountryFlag code={value} className="h-3 w-4.5 rounded-[2px]" />}
                {country(value)}
              </li>
            ))}
          </ul>
        )}
      </div>

      {cards.length >= MARQUEE_MIN ? (
        <div className="grid gap-6">
          <Row cards={cards.slice(0, half)} rating={t.rating} />
          <Row cards={cards.slice(half)} rating={t.rating} reverse />
        </div>
      ) : (
        cards.length > 0 && (
          <ul className="flex flex-wrap justify-center gap-6 px-6 max-[480px]:px-4">
            {cards.map((c) => (
              <ReviewCard key={c.id} c={c} ratingLabel={fill(t.rating, c.rating)} />
            ))}
          </ul>
        )
      )}

      <div className="mx-auto mt-12 max-w-[600px] px-6 max-[480px]:px-4">
        <CommentForm
          key={planId ?? ""}
          locale={locale}
          labels={t}
          countries={countryOptions}
          plans={planOptions}
          planId={planId}
        />
      </div>
    </section>
  );
}
