import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { cacheLife } from "next/cache";
import { Footer } from "@/components/Footer";
import { FreeTrialPopup } from "@/components/FreeTrialPopup";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { ScrollToTop } from "@/components/ScrollToTop";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { getContactInfo, getFooter, getNavbar } from "@/lib/data";
import { LOCALES, t } from "@/lib/i18n";
import { graph, organizationNode, websiteNode } from "@/lib/jsonld";
import { getI18n } from "@/lib/locale";
import { getSlugPaths } from "@/lib/routes";
import { siteUrl } from "@/lib/sanity/env";
import { SITE_NAME, buildNav, whatsappLink } from "@/lib/site";
import { FREE_TRIAL_HASH } from "@/lib/ui";
import "../globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  display: "swap",
  subsets: ["latin", "latin-ext"],
});

// Both languages are prerendered; proxy.ts redirects locale-less URLs to one of them.
export async function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { ui } = await getI18n();
  return {
    metadataBase: new URL(siteUrl),
    title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
    description: ui.hero.desc,
    // Default for every page; pages marked noIndex in Sanity override it via buildMetadata().
    robots: { index: true, follow: true },
  };
}

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, ui, href } = await getI18n();
  const [navbar, footer, contact, slugPaths, year] = await Promise.all([
    getNavbar(),
    getFooter(),
    getContactInfo(),
    getSlugPaths(),
    currentYear(),
  ]);
  const nav = buildNav(navbar, locale);
  const wa = whatsappLink(contact);

  return (
    <html lang={locale} className={`${jakarta.variable} scroll-smooth motion-reduce:scroll-auto`}>
      <body className="flex min-h-screen flex-col overflow-x-hidden bg-bg font-sans text-fg">
        <JsonLd data={graph(organizationNode(contact, locale, t(footer?.text, locale)), websiteNode(locale))} />
        <Navbar
          items={nav}
          locale={locale}
          slugPaths={slugPaths}
          homeHref={href("/")}
          ctaHref={href("/#plans")}
          ctaLabel={ui.subscribeNow}
          menuLabel={ui.menu}
          languageLabel={ui.language}
        />
        <main className="flex-1">{children}</main>
        <ScrollToTop label={ui.backToTop} />
        <FreeTrialPopup href={href(`/contact#${FREE_TRIAL_HASH}`)} labels={ui.trial} />
        {wa && <WhatsAppButton href={wa} label={ui.order.whatsapp} />}
        <Footer footer={footer} contact={contact} nav={nav} year={year} />
      </body>
    </html>
  );
}
