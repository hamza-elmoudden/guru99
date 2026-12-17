import { IconAndroid, IconSmartTv, IconTablet, IconWindows } from "@/components/Icons";
import type { Locale } from "@/lib/i18n";
import { getI18n } from "@/lib/locale";
import type { LocaleValue } from "@/lib/sanity/types";
import { cardTitle, featureIcon, infoCard, infoCardHover, section, sectionHeadCenter, sectionTitle, surfaces, type Surface } from "@/lib/ui";

const DEVICES: { Icon: typeof IconTablet; name: Record<Locale, string> }[] = [
  { Icon: IconAndroid, name: { en: "Android / Android TV", fr: "Android / Android TV", nl: "Android / Android TV", de: "Android / Android TV" } },
  { Icon: IconWindows, name: { en: "Windows", fr: "Windows", nl: "Windows", de: "Windows" } },
  { Icon: IconSmartTv, name: { en: "Smart TV", fr: "Smart TV", nl: "Smart-tv", de: "Smart-TV" } },
  { Icon: IconTablet, name: { en: "Tablet", fr: "Tablette", nl: "Tablet", de: "Tablet" } },
];

/** Compatible devices (home page). The heading is editable in the Studio (homePage → deviceSectionTitle). */
export async function DeviceSection({ title, id = "devices", surface = "main" }: { title?: LocaleValue; id?: string; surface?: Surface }) {
  const { locale, ui, tr } = await getI18n();
  const headingId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={headingId} className={`${section} ${surfaces[surface]}`}>
      <div className={sectionHeadCenter}>
        <h2 id={headingId} className={sectionTitle}>
          {tr(title) || ui.footer.devices}
        </h2>
      </div>

      <ul className="mx-auto grid max-w-[1200px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {DEVICES.map(({ Icon, name }) => (
          <li key={name.en} className={`${infoCard} ${infoCardHover}`}>
            <span className={featureIcon}>
              <Icon size={22} />
            </span>
            <span className={cardTitle}>{name[locale]}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
