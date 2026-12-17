import Link from "next/link";
import { getI18n } from "@/lib/locale";
import { card, cardPad, cardTitle, section, sectionEyebrow, sectionHeadCenter, sectionSubCenter, sectionTitle, surfaces, type Surface } from "@/lib/ui";

const linkClass = "text-secondary underline underline-offset-4 hover:text-heading";

/** "Hoe het werkt" (home page). Dutch copy only, so it renders nothing in the other languages. */
export async function HowItWorksSection({ id = "hoe-het-werkt", surface = "tint" }: { id?: string; surface?: Surface }) {
  const { locale, href } = await getI18n();
  if (locale !== "nl") return null;

  const headingId = `${id}-title`;
  const blocks = [
    {
      title: "Welke apparaten werken? Android TV en meer",
      text: "Je kunt tv kijken op Android TV, je smart-tv of een Fire TV Stick. Ook MAG-boxen worden ondersteund.",
    },
    {
      title: "Wat is de beste iptv app?",
      text: "Dat hangt af van je toestel. IPTV Smarters Pro is een populaire keuze: je vult je inloggegevens in en je zenders verschijnen.",
    },
    {
      title: "Binnen enkele minuten aan de slag",
      text: "Na je betaling ontvang je je inloggegevens per e-mail, meestal binnen enkele minuten.",
    },
    {
      title: "Wat kost een iptv abonnement?",
      text: (
        <>
          Je kiest 1, 3, 6 of 12 maanden en betaalt één keer voor die periode. Hoe langer de looptijd, hoe minder je per maand betaalt.{" "}
          <Link href={href("/#plans")} className={linkClass}>
            Bekijk abonnementen
          </Link>
        </>
      ),
    },
    {
      title: "Hulp nodig bij de installatie?",
      text: (
        <>
          Stuur ons een bericht via WhatsApp en we helpen je verder.{" "}
          <Link href={href("/contact")} className={linkClass}>
            Neem contact op
          </Link>
        </>
      ),
    },
  ];

  return (
    <section id={id} aria-labelledby={headingId} className={`${section} ${surfaces[surface]}`}>
      <div className={sectionHeadCenter}>
        <p className={sectionEyebrow}>Hoe het werkt</p>
        <h2 id={headingId} className={sectionTitle}>
          Tv kijken via je internetverbinding
        </h2>
        <p className={sectionSubCenter}>
          IPTV staat voor Internet Protocol Television: televisie kijken via internet in plaats van via kabel of satelliet. Je krijgt live zenders, plus films en series via video on demand.
        </p>
      </div>

      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-center gap-4">
        {blocks.map((block) => (
          <article key={block.title} className={`${card} ${cardPad} w-full md:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]`}>
            <h3 className={`${cardTitle} mb-3 text-lg`}>{block.title}</h3>
            <p className="leading-[1.7] text-muted">{block.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
