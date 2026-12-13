import { DEFAULT_LOCALE, LANGUAGE_NAMES, LOCALES, getDict, t, type Locale } from "@/lib/i18n";
import { absoluteUrl, getRouteIndex, type RouteEntry } from "@/lib/routes";
import { siteUrl } from "@/lib/sanity/env";
import { currencyCode, SITE_NAME } from "@/lib/site";

// https://llmstxt.org: a Markdown index of the site for LLMs. Built from lib/routes.ts like the sitemap,
// so it only lists indexable URLs. One block per language, the default language first.
export async function GET() {
  const entries = await getRouteIndex();
  const locales: Locale[] = [DEFAULT_LOCALE, ...LOCALES.filter((l) => l !== DEFAULT_LOCALE)];

  const block = (locale: Locale) => {
    const dict = getDict(locale);
    const mine = entries.filter((e) => e.indexed.includes(locale));

    const label = (e: RouteEntry) => {
      if (e.title) return t(e.title, locale);
      if (e.pageKey === "policy") return dict.policy.label;
      if (e.pageKey === "sitemap") return dict.sitemap.label;
      return dict.nav[e.pageKey as keyof typeof dict.nav] ?? e.path;
    };
    const line = (e: RouteEntry) => {
      const price = e.section === "plans" && e.price != null ? `: ${e.price} ${currencyCode(e.currency)}` : "";
      return `- [${label(e)}](${absoluteUrl(locale, e.paths[locale])})${price}`;
    };
    const section = (title: string, items: RouteEntry[]) => (items.length ? [`### ${title}`, ...items.map(line), ""] : []);

    return [
      `## ${LANGUAGE_NAMES[locale]}`,
      "",
      ...section("Pages", mine.filter((e) => e.section === "pages" && e.pageKey !== "sitemap")),
      ...section("Plans", mine.filter((e) => e.section === "plans")),
      ...section("Blog", mine.filter((e) => e.section === "blog")),
    ];
  };

  const body = [
    `# ${SITE_NAME}`,
    "",
    `> IPTV subscription service, available in ${locales.map((l) => LANGUAGE_NAMES[l]).join(", ")}. Digital subscriptions only: nothing is shipped.`,
    "",
    `Main language: ${LANGUAGE_NAMES[DEFAULT_LOCALE]}. Full sitemap: ${siteUrl}/sitemap.xml`,
    "",
    ...locales.flatMap(block),
  ]
    .join("\n")
    .trimEnd();

  return new Response(`${body}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
