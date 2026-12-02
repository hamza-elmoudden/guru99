import Image from "next/image";
import { Fragment } from "react";
import { DeviceMockup } from "@/components/DeviceMockup";
import { WaveDivider } from "@/components/WaveDivider";
import { altText } from "@/lib/i18n";
import { getI18n } from "@/lib/locale";
import { hasImage, urlFor } from "@/lib/sanity/image";
import type { InfoSection } from "@/lib/sanity/types";
import { IconCheck } from "@/components/Icons";
import { featureIcon, infoCard, infoCardHover, section, sectionLabel, sectionSub, sectionTitle, surfaces, type Surface } from "@/lib/ui";
import sectionImage from "@/public/tv-platform-features.jpeg";

type Feature = { icon?: string; text: string };

type Props = {
  sections: InfoSection[];
  /** Optional feature rows rendered under the first section (aboutPage.list). */
  features?: Feature[];
  id?: string;
  /** Replace the first section's image with the animated device mockup (home page). */
  mockup?: boolean;
  surface?: Surface;
};

/** "About" block(s) driven by Sanity `infoSection` documents. */
export async function InfoSections({ sections, features, id = "about", mockup = false, surface = "main" }: Props) {
  const { locale, ui, tr } = await getI18n();
  const items: (InfoSection | null)[] = sections.length ? sections : [null];

  return (
    <section id={id} className={`${section} ${surfaces[surface]} relative isolate overflow-hidden`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="glow-indigo absolute top-[5%] -left-[20%] h-[55%] w-[60%] opacity-70" />
        <div className="glow-violet absolute -right-[15%] bottom-[5%] h-[45%] w-[50%] opacity-60" />
      </div>
      {items.map((s, i) => {
        const title = s ? tr(s.title) : ui.about.title;
        const text = s ? tr(s.text) : "";
        const imageLeft = s?.imagePosition === "left";
        const alt = s && title ? altText(ui.alt.section, title) : ui.about.imageAlt;
        const showMockup = mockup && i === 0;

        return (
          <Fragment key={s?._id ?? i}>
          {i > 0 && <WaveDivider variant={i % 2 ? "b" : "a"} inline />}
          <div className={`relative mx-auto grid max-w-[1200px] grid-cols-2 items-center gap-20 not-first:mt-24 max-lg:gap-12 max-md:grid-cols-1 max-md:not-first:mt-16 ${showMockup ? "max-lg:grid-cols-1 max-lg:gap-20" : ""}`}>
            <div className={`max-md:order-2 ${imageLeft ? "order-2" : "order-1"}`}>
              {i === 0 && <span className={sectionLabel}>{ui.about.label}</span>}
              <h2 className={sectionTitle}>{title}</h2>
              {text && <p className={sectionSub}>{text}</p>}

              {i === 0 && features && features.length > 0 && (
                <div className="mt-10 grid gap-3">
                  {features.map((f, j) => (
                    <div className={`${infoCard} ${infoCardHover}`} key={j}>
                      <div className={featureIcon} aria-hidden>{f.icon || <IconCheck size={18} />}</div>
                      <h3 className="text-[0.95rem] font-medium text-heading">{f.text}</h3>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {showMockup ? (
              <div className={`relative py-8 max-md:order-1 ${imageLeft ? "order-1" : "order-2"}`}>
                <DeviceMockup locale={locale} />
              </div>
            ) : (
            <div className={`relative max-md:order-1 ${imageLeft ? "order-1" : "order-2"}`}>
              <div aria-hidden className="pointer-events-none absolute -inset-4 -z-1 rounded-[40px] bg-gradient-primary opacity-20 blur-3xl max-md:hidden" />
              <div aria-hidden className="pointer-events-none absolute inset-0 z-1 rounded-2xl ring-1 ring-line ring-inset" />
              {s && hasImage(s.image) ? (
                <Image
                  src={urlFor(s.image).width(1200).url()}
                  alt={alt}
                  width={1200}
                  height={800}
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="block h-auto w-full rounded-2xl shadow-media"
                />
              ) : (
                <Image
                  src={sectionImage}
                  alt={alt}
                  placeholder="blur"
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="block h-auto w-full rounded-2xl shadow-media"
                />
              )}
            </div>
            )}
          </div>
          </Fragment>
        );
      })}
    </section>
  );
}
