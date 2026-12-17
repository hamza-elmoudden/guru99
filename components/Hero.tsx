import Image from "next/image";
import Link from "next/link";
import { slugFor } from "@/lib/i18n";
import { getI18n } from "@/lib/locale";
import type { HomePage, Plan } from "@/lib/sanity/types";
import { formatPrice } from "@/lib/site";
import { btnAccent, btnLarge, btnOutline, cardSave, FREE_TRIAL_HASH } from "@/lib/ui";
import { HeroReveal, HeroTitle } from "@/components/HeroText";
import { IconArrowRight, IconPlay } from "@/components/Icons";
import heroImage from "@/public/hero-smart-tv.jpeg";

/** Plans have no duration field; the English slug carries it ("iptv-12-months-best-value"). */
const findByMonths = (plans: Plan[], months: number) =>
  plans.find((p) => new RegExp(`(^|-)${months}-months?(-|$)`).test(slugFor(p.slugs, "en")));

export async function Hero({ home, plans }: { home: HomePage; plans: Plan[] }) {
  const { locale, ui, tr, href } = await getI18n();
  const title = tr(home?.title) || ui.hero.title;
  const desc = tr(home?.shortDescription) || ui.hero.desc;
  const priceCards = [
    { months: 1, label: ui.hero.oneMonth },
    { months: 12, label: ui.hero.twelveMonths },
  ].flatMap(({ months, label }) => {
    const plan = findByMonths(plans, months);
    return plan?.price == null ? [] : [{ months, label, plan, price: plan.price }];
  });

  return (
    <section
      id="hero"
      className="surface-dark relative isolate -mt-[calc(var(--nav-h)+env(safe-area-inset-top,0px))] flex min-h-svh items-center overflow-hidden bg-bg pt-[calc(var(--nav-h)+env(safe-area-inset-top,0px))]"
    >
      {/* Background: the photo as a subtle texture under a dark overlay that melts into the page canvas, plus two radial glows (plain gradients, no blur filter). */}
      <Image
        src={heroImage}
        alt={ui.alt.hero}
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover opacity-30"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-hero-scrim" />
        <div className="glow-indigo absolute -top-[25%] -left-[10%] h-[85%] w-[70%] max-md:w-[140%]" />
        <div className="glow-violet absolute -right-[15%] -bottom-[20%] h-[75%] w-[65%] max-md:w-[140%]" />
      </div>

      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-6 py-24 md:px-8 lg:flex-row lg:items-center lg:justify-between max-[480px]:px-4 max-[480px]:py-16">
        <div className="max-w-[760px] min-w-0">
          <Link
            href={href("/#plans")}
            className="group mb-8 inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-white/[0.04] py-1 pr-3 pl-1 text-[0.8rem] font-medium text-muted transition-colors duration-200 hover:border-line-bold hover:text-heading"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-secondary/30 bg-secondary/10 px-2 py-0.5 text-secondary">
              <span className="size-1.5 animate-pulse-dot rounded-full bg-secondary" />
              {ui.hero.live}
            </span>
            {ui.hero.badge}
            <IconArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </Link>

          <HeroTitle
            text={title}
            className="mb-6 text-[clamp(2.5rem,6.4vw,4.75rem)] leading-[1.04] font-extrabold tracking-[-0.045em] text-heading"
          />
          <HeroReveal>
            <p className="mb-10 max-w-[580px] text-[1.125rem] leading-[1.6] text-muted max-[480px]:text-base">{desc}</p>

            <div className="flex flex-wrap gap-3 max-[480px]:flex-col">
              <Link href={href("/#plans")} className={`${btnAccent} ${btnLarge}`}>
                <IconPlay size={16} />
                {ui.explorePlans}
              </Link>
              <Link href={href("/contact")} className={`${btnOutline} ${btnLarge}`}>
                {ui.contactUs}
                <IconArrowRight size={16} />
              </Link>
            </div>

            <dl className="mt-16 grid max-w-[720px] grid-cols-4 gap-px overflow-hidden rounded-2xl border border-line-strong bg-line shadow-float md:backdrop-blur-md max-sm:grid-cols-2">
              {ui.hero.stats.map(([num, label]) => (
                <div
                  className="flex flex-col-reverse gap-1.5 bg-white/[0.04] px-5 py-5 md:bg-white/[0.05]"
                  key={label}
                >
                  <dt className="text-[0.8rem] text-muted">{label}</dt>
                  <dd className="text-[1.75rem] leading-none font-bold tracking-[-0.03em] text-gradient-accent">{num}</dd>
                </div>
              ))}
            </dl>
          </HeroReveal>
        </div>

        {priceCards.length > 0 && (
          <ul className="grid shrink-0 grid-cols-2 gap-3 lg:w-[260px] lg:grid-cols-1">
            <li className="col-span-2 lg:col-span-1">
              <Link
                href={href(`/contact#${FREE_TRIAL_HASH}`)}
                className={`${btnAccent} w-full justify-center`}
              >
                🎁 {ui.trial.cta}
                <IconArrowRight size={16} />
              </Link>
            </li>
            {priceCards.map(({ months, label, plan, price }) => (
              <li key={months}>
                <Link
                  href={href(`/plans/${slugFor(plan.slugs, locale)}`)}
                  className="relative block h-full rounded-2xl border-2 border-accent bg-white/[0.05] p-5 shadow-[0_0_32px_-8px_var(--icon-accent)] transition duration-200 hover:-translate-y-0.5 hover:bg-white/[0.08] hover:shadow-[0_0_44px_-6px_var(--icon-accent)] md:backdrop-blur-md max-[480px]:p-4"
                >
                  {months === 12 && (
                    <span className="absolute -top-3 right-3 rounded-full bg-accent px-2.5 py-0.5 text-[0.7rem] font-bold whitespace-nowrap text-scrim shadow-badge">
                      {ui.plans.bestSeller}
                    </span>
                  )}
                  <span className="mb-2 block text-[0.85rem] font-medium text-muted">{label}</span>
                  <span className="block text-[2rem] leading-none font-extrabold tracking-[-0.03em] text-gradient-accent">
                    {formatPrice(price, plan.currency)}
                  </span>
                  {plan.oldPrice && plan.oldPrice > price ? (
                    <span className="mt-2 block text-[0.85rem] text-subtle">
                      <s>{formatPrice(plan.oldPrice, plan.currency)}</s>
                      <span className={cardSave}>
                        {ui.plans.save} {Math.round((1 - price / plan.oldPrice) * 100)}%
                      </span>
                    </span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
