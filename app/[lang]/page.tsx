import type { Metadata } from "next";
import { ChannelsSlider } from "@/components/ChannelsSlider";
import { CountriesSection } from "@/components/CountriesSection";
import { DeviceSection } from "@/components/DeviceSection";
import { FaqSection } from "@/components/FaqSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { FreeTrialSection } from "@/components/FreeTrialSection";
import { GuideSection } from "@/components/GuideSection";
import { Hero } from "@/components/Hero";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { InfoSections } from "@/components/InfoSections";
import { MoviesSlider } from "@/components/MoviesSlider";
import { JsonLd } from "@/components/JsonLd";
import { WaveDivider } from "@/components/WaveDivider";
import { PricingSection } from "@/components/PricingSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { getComments, getFaqPage, getHomePage, getInfoSections, getPlanSection, getPlans } from "@/lib/data";
import { getI18n } from "@/lib/locale";
import { graph, homePageNode, serviceNode } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [{ locale, tr }, home] = await Promise.all([getI18n(), getHomePage()]);
  return buildMetadata(home?.seo, {
    title: tr(home?.title),
    description: tr(home?.shortDescription),
    path: "/",
  }, locale);
}

export default async function HomePage() {
  const [{ locale, tr }, home, infoSections, plans, planSection, faq, reviews] = await Promise.all([
    getI18n(),
    getHomePage(),
    getInfoSections(),
    getPlans(),
    getPlanSection(),
    getFaqPage(),
    getComments(),
  ]);

  const jsonLd = graph(
    ...plans.map((plan) => serviceNode(plan, locale)),
    homePageNode({ name: tr(home?.title), description: tr(home?.shortDescription) }, faq, reviews, locale),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <Hero home={home} plans={plans} />
      <ChannelsSlider />
      <HowItWorksSection />
      <InfoSections sections={infoSections} mockup />
      <FeaturesSection />
      <DeviceSection title={home?.deviceSectionTitle} />
      <CountriesSection />
      <WaveDivider />
      <MoviesSlider />
      <WaveDivider variant="b" />
      <TestimonialsSection />
      <FreeTrialSection />
      <PricingSection plans={plans} section={planSection} />
      <GuideSection />
      <WaveDivider />
      <FaqSection faq={faq} />
    </>
  );
}
