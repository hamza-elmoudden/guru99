import { FeatureGrid } from "@/components/FeatureGrid";
import { getI18n } from "@/lib/locale";
import { section, sectionEyebrow, sectionHeadCenter, sectionSubCenter, sectionTitle, surfaces, type Surface } from "@/lib/ui";

/** "Why choose us" grid of six feature cards (home page, after About). */
export async function FeaturesSection({ id = "features", surface = "tint" }: { id?: string; surface?: Surface }) {
  const { ui } = await getI18n();
  const { label, title, sub, items } = ui.features;
  const headingId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={headingId} className={`${section} ${surfaces[surface]} relative isolate overflow-hidden`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {/* Faint dot grid, fading out towards the edges. */}
        <div className="absolute inset-0 bg-dots" />
        <div className="glow-indigo absolute -right-[10%] -bottom-[15%] h-[60%] w-[50%] opacity-60" />
      </div>

      <div className={sectionHeadCenter}>
        <p className={sectionEyebrow}>{label}</p>
        <h2 id={headingId} className={sectionTitle}>
          {title}
        </h2>
        <p className={sectionSubCenter}>{sub}</p>
      </div>

      <FeatureGrid items={items} />
    </section>
  );
}
