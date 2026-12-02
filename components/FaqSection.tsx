import { getI18n } from "@/lib/locale";
import type { FaqPage } from "@/lib/sanity/types";
import { emptyNote, section, sectionHeadCenter, sectionLabel, sectionTitle, surfaces, type Surface } from "@/lib/ui";
import { FaqAccordion } from "./FaqAccordion";

export async function FaqSection({ faq, showHeader = true, surface = "tint" }: { faq: FaqPage; showHeader?: boolean; surface?: Surface }) {
  const { ui, tr } = await getI18n();
  const items = (faq?.questions ?? [])
    .map((q) => ({ question: tr(q.question), answer: tr(q.answer) }))
    .filter((q) => q.question);

  return (
    <section id="faq" className={`${section} ${surfaces[surface]} relative`}>
      <div className="mx-auto max-w-[800px]">
        {showHeader ? (
          <div className={sectionHeadCenter}>
            <span className={sectionLabel}>{ui.faq.label}</span>
            <h2 className={sectionTitle}>{tr(faq?.title) || ui.faq.title}</h2>
          </div>
        ) : (
          <h2 className="sr-only">{ui.faq.label}</h2>
        )}
        {items.length ? <FaqAccordion items={items} /> : <p className={emptyNote}>{ui.faq.empty}</p>}
      </div>
    </section>
  );
}
