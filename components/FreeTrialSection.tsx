import Link from "next/link";
import { IconArrowRight } from "@/components/Icons";
import { getI18n } from "@/lib/locale";
import { btnAccent, btnLarge, FREE_TRIAL_HASH, section, sectionEyebrow, surfaces, type Surface } from "@/lib/ui";

/** Call to action (home page after the reviews, and below each plan page): request a free 24-hour trial via the contact form. */
export async function FreeTrialSection({ id = "free-trial-cta", surface = "tint" }: { id?: string; surface?: Surface }) {
  const { ui, href } = await getI18n();
  const t = ui.trial;
  const headingId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={headingId} className={`${section} ${surfaces[surface]}`}>
      <div className="relative isolate mx-auto max-w-[1100px] overflow-hidden rounded-3xl border border-line-strong bg-panel px-12 py-14 shadow-float max-md:px-6 max-md:py-10">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="glow-indigo absolute -top-1/2 -left-[10%] h-[200%] w-[60%]" />
          <div className="glow-violet absolute -right-[10%] -bottom-1/2 h-[160%] w-[50%] opacity-70" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-primary" />
        </div>

        <div className="grid grid-cols-[1.3fr_1fr] items-center gap-10 max-md:grid-cols-1">
          <div>
            <p className={sectionEyebrow}>{t.label}</p>
            <h2
              id={headingId}
              className="mb-4 text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance text-gradient-heading"
            >
              <span aria-hidden className="mr-2">🎁</span>
              {t.title}
            </h2>
            <p className="max-w-[520px] text-[1.02rem] leading-[1.7] text-muted">{t.sub}</p>
          </div>

          <div className="flex flex-col gap-6">
            <ul className="grid gap-3">
              {t.points.map((point) => (
                <li key={point} className="flex items-center gap-3 text-[0.95rem] text-fg">
                  <span
                    aria-hidden
                    className="flex size-6 shrink-0 items-center justify-center rounded-full bg-success/15 text-[0.8rem] font-bold text-success"
                  >
                    ✓
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <div>
              <Link href={href(`/contact#${FREE_TRIAL_HASH}`)} className={`${btnAccent} ${btnLarge} max-[480px]:w-full`}>
                {t.cta}
                <IconArrowRight size={16} />
              </Link>
              <p className="mt-3 text-[0.8rem] text-subtle">{t.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
