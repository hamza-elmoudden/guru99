// JSON-LD builders following the shapes in schema_query/schema.js.txt.
import { INTL_LOCALES, LOCALES, localePath, slugFor, t, type Locale } from "./i18n";
import { siteUrl } from "./sanity/env";
import { hasImage, urlFor } from "./sanity/image";
import type { ContactInfo, FaqPage, Plan } from "./sanity/types";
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

export function productNode(plan: Plan, locale: Locale) {
  const url = `${siteUrl}${localePath(locale, `/plans/${slugFor(plan.slugs, locale)}`)}`;
  return {
    "@type": "Product",
    "@id": `${url}#product`,
    name: t(plan.title, locale),
    description: t(plan.shortDescription, locale) || t(plan.description, locale),
    image: hasImage(plan.image) ? [urlFor(plan.image).width(1200).url()] : undefined,
    brand: { "@type": "Brand", name: SITE_NAME },
    category: "IPTV Subscription",
    sku: slugFor(plan.slugs, "en"),
    aggregateRating: ratingNode(plan),
    offers: {
      "@type": "Offer",
      url,
      price: plan.price != null ? plan.price.toFixed(2) : undefined,
      priceCurrency: currencyCode(plan.currency),
      availability: "https://schema.org/InStock",
      eligibleRegion: areaServedNode(),
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": ORG_ID },
      shippingDetails: shippingDetailsNode(plan),
      hasMerchantReturnPolicy: returnPolicyNode(locale),
    },
  };
}

/** Star rating shown in Product rich results. */
const RATING_VALUE = 4.5;

/** Uses the plan's sales count as the rating count; omitted when there are no sales. */
function ratingNode(plan: Plan) {
  const count = plan.salesCount ?? 0;
  if (count < 1) return undefined;
  return {
    "@type": "AggregateRating",
    ratingValue: RATING_VALUE,
    bestRating: 5,
    worstRating: 1,
    ratingCount: count,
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

/** Digital delivery: the activation code is sent for free after payment (within a day). */
function shippingDetailsNode(plan: Plan) {
  return {
    "@type": "OfferShippingDetails",
    shippingRate: { "@type": "MonetaryAmount", value: 0, currency: currencyCode(plan.currency) },
    shippingDestination: MARKET_COUNTRIES.map((country) => ({ "@type": "DefinedRegion", addressCountry: country })),
    deliveryTime: {
      "@type": "ShippingDeliveryTime",
      handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 1, unitCode: "DAY" },
      transitTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
    },
  };
}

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

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
