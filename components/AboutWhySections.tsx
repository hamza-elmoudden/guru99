import { FeaturesSection } from "@/components/FeaturesSection";
import { InfoSections } from "@/components/InfoSections";
import { getInfoSections } from "@/lib/data";
import type { Surface } from "@/lib/ui";

/**
 * "About us" + "Why choose us" pair for the inner pages (contact, blog, policy, plan).
 * Follows a default-surface section: About is `warm`, Why is `tint` (or `main` when a tinted section follows).
 */
export async function AboutWhySections({ whySurface = "tint" }: { whySurface?: Surface }) {
  const sections = await getInfoSections();
  return (
    <>
      <InfoSections sections={sections} id="about" surface="warm" />
      <FeaturesSection surface={whySurface} />
    </>
  );
}
