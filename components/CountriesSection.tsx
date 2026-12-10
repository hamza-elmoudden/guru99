import { CountryFlag, type FlagCode } from "@/components/CountryFlag";
import { INTL_LOCALES } from "@/lib/i18n";
import { getI18n } from "@/lib/locale";
import { cardTitle, infoCard, infoCardHover, section, sectionEyebrow, sectionHeadCenter, sectionSubCenter, sectionTitle, surfaces, type Surface } from "@/lib/ui";

const COUNTRIES: FlagCode[] = ["FI", "SE", "NO", "DK", "BE", "NL", "FR", "DE", "CH", "AT", "GB", "ES", "IT", "PL"];

/** "Watch from any country" flag grid (home page, after the features). */
export async function CountriesSection({ id = "countries", surface = "warm" }: { id?: string; surface?: Surface }) {
  const { locale, ui } = await getI18n();
  const { label, title, sub, more } = ui.countries;
  const names = new Intl.DisplayNames(INTL_LOCALES[locale], { type: "region" });
  const headingId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={headingId} className={`${section} ${surfaces[surface]}`}>
      <div className={sectionHeadCenter}>
        <p className={sectionEyebrow}>{label}</p>
        <h2 id={headingId} className={sectionTitle}>
          {title}
        </h2>
        <p className={sectionSubCenter}>{sub}</p>
      </div>

      <h3 className={`${cardTitle} mb-8 text-center text-lg`}>{more}</h3>

      <ul className="mx-auto flex max-w-[1200px] flex-wrap justify-center gap-4 max-[480px]:gap-2.5">
        {COUNTRIES.map((code) => (
          <li key={code} className={`${infoCard} ${infoCardHover} w-52 max-[480px]:w-[calc(50%-0.3125rem)] max-[480px]:gap-2.5 max-[480px]:px-3`}>
            <CountryFlag code={code} className="h-6 w-9 shrink-0 rounded-[3px] border border-line" />
            <span className="text-[0.9rem] font-medium text-heading">{names.of(code)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
