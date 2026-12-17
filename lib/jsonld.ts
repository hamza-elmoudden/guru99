// JSON-LD builders following the shapes in schema_query/schema.js.txt.
import { INTL_LOCALES, LOCALES, localePath, slugFor, t, type Locale } from "./i18n";
import { siteUrl } from "./sanity/env";
import { hasImage, urlFor } from "./sanity/image";
import type { CommentsData, ContactInfo, FaqPage, Plan } from "./sanity/types";
import { SITE_NAME, currencyCode, whatsappLink } from "./site";

export const ORG_ID = `${siteUrl}/#organization`;
export const WEBSITE_ID = `${siteUrl}/#website`;
/** Brand logo: the app icon (app/icon.svg), served by Next at /icon.svg. */
const LOGO_URL = `${siteUrl}/icon.svg`;

export function organizationNode(contact: ContactInfo, locale: Locale, description?: string) {
  const sameAs = [contact?.facebook, whatsappLink(contact)].filter(Boolean);
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: siteUrl,
    logo: { "@type": "ImageObject", "@id": `${siteUrl}/#logo`, url: LOGO_URL, contentUrl: LOGO_URL, caption: SITE_NAME },
    image: { "@id": `${siteUrl}/#logo` },
    description: description || undefined,
    email: contact?.email || undefined,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: `${siteUrl}${localePath(locale, "/contact")}`,
      telephone: contact?.whatsapp || undefined,
      email: contact?.email || undefined,
      areaServed: MARKET_COUNTRIES,
      availableLanguage: LOCALES.map((l) => INTL_LOCALES[l]),
    },
    areaServed: areaServedNode(),
    sameAs: sameAs.length ? sameAs : undefined,
  };
}

function areaServedNode() {
  return MARKET_COUNTRIES.map((country) => ({ "@type": "Country", name: COUNTRY_NAMES[country], identifier: country }));
}

export function websiteNode(locale: Locale) {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: siteUrl,
    name: SITE_NAME,
    inLanguage: locale,
    publisher: { "@id": ORG_ID },
  };
}

/** How the account details reach the buyer: nothing is shipped. */
const DELIVERY_CHANNEL: Record<Locale, string> = {
  en: "Instant digital delivery by email",
  fr: "Livraison numérique instantanée par e-mail",
  nl: "Directe digitale levering via e-mail",
  de: "Sofortige digitale Lieferung per E-Mail",
};

/**
 * A plan is a digital subscription, so it is a Service (no shipping, condition or SKU).
 * Pass `reviews` (this plan's, as shown on the page) to add the rating; it is then also typed as a
 * Product, because Google shows review stars for products but not for services.
 */
export function serviceNode(plan: Plan, locale: Locale, reviews?: CommentsData) {
  const url = `${siteUrl}${localePath(locale, `/plans/${slugFor(plan.slugs, locale)}`)}`;
  return {
    "@type": reviews?.total ? ["Product", "Service"] : "Service",
    "@id": `${url}#service`,
    url,
    name: t(plan.title, locale),
    description: t(plan.shortDescription, locale) || t(plan.description, locale),
    image: hasImage(plan.image) ? [urlFor(plan.image).width(1200).url()] : undefined,
    serviceType: "IPTV Subscription",
    brand: { "@type": "Brand", name: SITE_NAME },
    provider: { "@id": ORG_ID },
    areaServed: areaServedNode(),
    availableChannel: { "@type": "ServiceChannel", name: DELIVERY_CHANNEL[locale], serviceUrl: url },
    offers: {
      "@type": "Offer",
      url,
      price: plan.price != null ? plan.price.toFixed(2) : undefined,
      priceCurrency: currencyCode(plan.currency),
      availability: "https://schema.org/InStock",
      eligibleRegion: areaServedNode(),
      seller: { "@id": ORG_ID },
      hasMerchantReturnPolicy: returnPolicyNode(locale),
    },
    ...ratingNodes(reviews),
  };
}

/** The overall rating of the shown reviews; `undefined` when there are none. */
function aggregateRatingNode(reviews?: CommentsData) {
  if (!reviews?.total || reviews.average == null) return undefined;
  return {
    "@type": "AggregateRating",
    ratingValue: Number(reviews.average.toFixed(1)),
    reviewCount: reviews.total,
    bestRating: 5,
    worstRating: 1,
  };
}

/** `aggregateRating` and `review` from visitor reviews; nothing when there are none. */
function ratingNodes(reviews?: CommentsData) {
  const aggregateRating = aggregateRatingNode(reviews);
  if (!reviews || !aggregateRating) return {};
  return {
    aggregateRating,
    review: reviews.comments
      .filter((c) => c.fullname && c.comment && c.stars)
      .map((c) => ({
        "@type": "Review",
        author: { "@type": "Person", name: c.fullname },
        datePublished: c._createdAt.slice(0, 10),
        reviewBody: c.comment,
        reviewRating: { "@type": "Rating", ratingValue: c.stars, bestRating: 5, worstRating: 1 },
      })),
  };
}

/** Countries the service is sold to: Belgium, France, Netherlands, Germany (ISO 3166-1 alpha-2). */
export const MARKET_COUNTRIES = ["BE", "FR", "NL", "DE"] as const;
const COUNTRY_NAMES: Record<(typeof MARKET_COUNTRIES)[number], string> = {
  BE: "Belgium",
  FR: "France",
  NL: "Netherlands",
  DE: "Germany",
};
/** Refund window in days; keep in sync with the policy page text in lib/i18n.ts. */
export const REFUND_DAYS = 6;

function returnPolicyNode(locale: Locale) {
  return {
    "@type": "MerchantReturnPolicy",
    applicableCountry: MARKET_COUNTRIES,
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: REFUND_DAYS,
    returnFees: "https://schema.org/FreeReturn",
    refundType: "https://schema.org/FullRefund",
    merchantReturnLink: `${siteUrl}${localePath(locale, "/policy")}`,
  };
}

export function faqNode(faq: FaqPage, path: string, name: string, locale: Locale) {
  const url = `${siteUrl}${localePath(locale, path)}`;
  return {
    "@type": "FAQPage",
    "@id": `${url}#webpage`,
    url,
    name,
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    mainEntity: (faq?.questions ?? []).map((item) => ({
      "@type": "Question",
      name: t(item.question, locale),
      acceptedAnswer: { "@type": "Answer", text: t(item.answer, locale) },
    })),
  };
}

/**
 * The home page, with the overall rating of all shown reviews. When it lists the FAQ it is one node
 * typed as both WebPage and FAQPage, so the page is not described twice.
 */
export function homePageNode(
  page: { name: string; description?: string },
  faq: FaqPage | null,
  reviews: CommentsData,
  locale: Locale,
) {
  const url = `${siteUrl}${localePath(locale, "/")}`;
  const questions = faq?.questions?.length ? faqNode(faq, "/", page.name, locale) : undefined;
  return {
    ...questions,
    "@type": questions ? ["WebPage", "FAQPage"] : "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.name,
    description: page.description || undefined,
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    aggregateRating: aggregateRatingNode(reviews),
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
