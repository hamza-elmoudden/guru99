import { LOCALES } from "../i18n";

// GROQ queries, based on schema_query/sanity-queries.txt.
// Change from the source file: slugs are per language (Studio `localeSlug`) and projected to
// plain strings: "slugs": { en, fr, nl, de }. A legacy single `slug.current` counts as the English slug.
const SLUG_EN = `coalesce(slug.en.current, slug.current)`;
const SLUGS = `"slugs": { ${LOCALES.map((l) => `"${l}": ${l === "en" ? SLUG_EN : `slug.${l}.current`}`).join(", ")} }`;
const HAS_SLUG = `defined(${SLUG_EN})`;
// A document is reachable under the slug of any of its languages (the page canonicalizes to its own language's slug).
const SLUG_MATCH = `$slug in [${SLUG_EN}, ${LOCALES.filter((l) => l !== "en").map((l) => `slug.${l}.current`).join(", ")}]`;

const SEO = `seo {
  metaTitle, metaDescription, keywords, canonicalUrl, noIndex,
  ogTitle, ogDescription, ogImage, ogType
}`;

// ── Singletons ────────────────────────────────────────────
export const HOME_PAGE_QUERY = `*[_type == "homePage"][0] {
  title, shortDescription, deviceSectionTitle, ${SEO}
}`;

export const ABOUT_PAGE_QUERY = `*[_type == "aboutPage"][0] {
  title, description, list[] { icone, text }, ${SEO}
}`;

export const FAQ_PAGE_QUERY = `*[_type == "faqPage"][0] {
  title, questions[] { question, answer }, ${SEO}
}`;

export const BLOG_PAGE_QUERY = `*[_type == "blogPage"][0] {
  title, description, postsPerPage, ${SEO}
}`;

export const CONTACT_INFO_QUERY = `*[_type == "contactInfo"][0] {
  whatsapp, email, facebook, address
}`;

export const FOOTER_QUERY = `*[_type == "footer"][0] { title, text }`;

export const NAVBAR_QUERY = `*[_type == "navbar"][0] { names[] }`;

export const PLAN_SECTION_QUERY = `*[_type == "plansection"][0] { title, shorttext }`;

// ── Collections ───────────────────────────────────────────
export const INFO_SECTIONS_QUERY = `*[_type == "infoSection"] | order(_createdAt asc) {
  _id, name, title, text, image, imagePosition
}`;

const PLAN_FIELDS = `
  _id, title, shortDescription, description, currency, price, oldPrice,
  image, salesCount, ${SLUGS}, ${SEO}
`;

export const PLANS_QUERY = `*[_type == "plan" && ${HAS_SLUG}] | order(price asc) {
  ${PLAN_FIELDS}
}`;

export const PLAN_BY_SLUG_QUERY = `*[_type == "plan" && ${SLUG_MATCH}][0] {
  ${PLAN_FIELDS}
}`;


const POST_CARD_FIELDS = `
  _id, title, ${SLUGS}, coverImage,
  categories[]-> { _id, title, color },
  tags, author-> { name, avatar }, status, publishedAt, featured, excerpt
`;

// Only published posts are public. Featured posts are pinned to the top.
const PUBLISHED_POSTS = `*[_type == "post" && status == "published" && ${HAS_SLUG}]`;

export const POSTS_PAGE_QUERY = `{
  "total": count(${PUBLISHED_POSTS}),
  "posts": ${PUBLISHED_POSTS} | order(featured desc, publishedAt desc) [$start...$end] {
    ${POST_CARD_FIELDS}
  }
}`;

export const POST_BY_SLUG_QUERY = `${PUBLISHED_POSTS}[${SLUG_MATCH}][0] {
  ${POST_CARD_FIELDS}, body, ${SEO}
}`;

// Visitor reviews: only those switched on in the Studio ("Show Comment").
// $planId narrows them to one plan's reviews; null means all of them.
const SHOWN_COMMENTS = `*[_type == "comment" && show == true && (!defined($planId) || plan._ref == $planId)]`;

export const COMMENTS_QUERY = `{
  "total": count(${SHOWN_COMMENTS}),
  "average": math::avg(${SHOWN_COMMENTS}.stars),
  "countries": array::unique(${SHOWN_COMMENTS}.country),
  "comments": ${SHOWN_COMMENTS} | order(_createdAt desc) [0...30] {
    _id, _createdAt, fullname, country, stars, comment, "planTitle": plan->title
  }
}`;

// ── Route index (sitemaps + generateStaticParams) ─────────
// Translations are per field, so a document "exists" in a language when its
// title and main text are filled in that language (see lib/routes.ts).
const HAS = (field: string, l: string) => `(length(title.${l}) > 0 && length(${field}.${l}) > 0) == true`;
const AVAILABILITY = (field: string) => LOCALES.map((l) => `"${l}": ${HAS(field, l)}`).join(", ");
const INDEXING = `"noIndex": seo.noIndex == true, "canonicalUrl": seo.canonicalUrl`;

export const ROUTE_INDEX_QUERY = `{
  "singletons": *[_type in ["homePage", "aboutPage", "faqPage", "blogPage", "contactInfo"]] {
    _type, _updatedAt, ${INDEXING}
  },
  "plans": *[_type == "plan" && ${HAS_SLUG}] | order(price asc) {
    ${SLUGS}, _updatedAt, title, price, currency,
    ${AVAILABILITY("description")}, ${INDEXING}
  },
  "posts": ${PUBLISHED_POSTS} | order(publishedAt desc) {
    ${SLUGS}, _updatedAt, publishedAt, title,
    ${AVAILABILITY("body")}, ${INDEXING}
  }
}`;
