import { GUIDE } from "@/lib/guide";
import { getI18n } from "@/lib/locale";
import { cardTitle, proseText, section, sectionEyebrow, sectionHeadCenter, sectionSubCenter, sectionTitle, surfaces, type Surface } from "@/lib/ui";

/** Long-form "how IPTV works" text (home page, between the plans and the FAQ). */
export async function GuideSection({ id = "guide", surface = "warm" }: { id?: string; surface?: Surface }) {
  const { locale } = await getI18n();
  const { label, title, intro, blocks } = GUIDE[locale];
  const headingId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={headingId} className={`${section} ${surfaces[surface]}`}>
      <div className={sectionHeadCenter}>
        <p className={sectionEyebrow}>{label}</p>
        <h2 id={headingId} className={sectionTitle}>
          {title}
        </h2>
        <p className={sectionSubCenter}>{intro}</p>
      </div>

      <div className="mx-auto grid max-w-[800px] gap-10">
        {blocks.map((block) => (
          <article key={block.title}>
            <h3 className={`${cardTitle} mb-4 text-xl`}>{block.title}</h3>
            <div className={`${proseText} grid gap-4`}>
              {block.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
