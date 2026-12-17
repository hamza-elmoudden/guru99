// Mirrors the Studio schema in ../sanit-iptv/schemaTypes.
// Every translatable field is a `localeString` / `localeText` object: { en, fr, nl, de } (en is the Studio default).

export type LocaleValue = { en?: string; fr?: string; nl?: string; de?: string } | null | undefined;

/** Per-language slugs (Studio `localeSlug`, projected to plain strings). Missing languages fall back to `en`. */
export type LocaleSlugs = { en?: string | null; fr?: string | null; nl?: string | null; de?: string | null };

/** Studio `localeKeywords`: comma-separated text per language. Documents not re-saved since the tag-list schema still hold arrays. */
export type LocaleKeywords = { en?: string | string[]; fr?: string | string[]; nl?: string | string[]; de?: string | string[] };

export type SanityImage = {
  _type?: "image";
  asset?: { _ref: string; _type?: "reference" };
  hotspot?: { x: number; y: number; height: number; width: number };
  crop?: { top: number; bottom: number; left: number; right: number };
};

export type Seo = {
  metaTitle?: LocaleValue;
  metaDescription?: LocaleValue;
  keywords?: LocaleKeywords | string[] | null;
  canonicalUrl?: string;
  noIndex?: boolean;
  ogTitle?: LocaleValue;
  ogDescription?: LocaleValue;
  ogImage?: SanityImage;
  ogType?: "website" | "article" | "product";
} | null;

export type HomePage = {
  title?: LocaleValue;
  shortDescription?: LocaleValue;
  deviceSectionTitle?: LocaleValue;
  seo?: Seo;
} | null;

export type AboutPage = {
  title?: LocaleValue;
  description?: LocaleValue;
  list?: { icone?: string; text?: LocaleValue }[] | null;
  seo?: Seo;
} | null;

export type FaqPage = {
  title?: LocaleValue;
  questions?: { question?: LocaleValue; answer?: LocaleValue }[] | null;
  seo?: Seo;
} | null;

export type BlogPage = {
  title?: LocaleValue;
  description?: LocaleValue;
  postsPerPage?: number;
  seo?: Seo;
} | null;

export type ContactInfo = {
  whatsapp?: string;
  email?: string;
  facebook?: string;
  address?: LocaleValue;
} | null;

export type Footer = { title?: LocaleValue; text?: LocaleValue } | null;

export type Navbar = { names?: LocaleValue[] | null } | null;

export type PlanSection = {
  title?: LocaleValue;
  shorttext?: LocaleValue;
} | null;

export type InfoSection = {
  _id: string;
  name?: string;
  title?: LocaleValue;
  text?: LocaleValue;
  image?: SanityImage;
  imagePosition?: "left" | "right";
};

export type Plan = {
  _id: string;
  title?: LocaleValue;
  shortDescription?: LocaleValue;
  description?: LocaleValue;
  currency?: string;
  price?: number;
  oldPrice?: number;
  image?: SanityImage;
  salesCount?: number;
  slugs?: LocaleSlugs | null;
  seo?: Seo;
};

/** A visitor review. `country` is an ISO code when sent from the site, free text if typed in the Studio. */
export type Comment = {
  _id: string;
  _createdAt: string;
  fullname?: string;
  country?: string;
  stars?: number;
  comment?: string;
  planTitle?: LocaleValue;
};

export type CommentsData = {
  total: number;
  average: number | null;
  countries: (string | null)[];
  comments: Comment[];
};

export type Category = { _id: string; title?: LocaleValue; color?: string };

export type Post = {
  _id: string;
  title?: LocaleValue;
  slugs?: LocaleSlugs | null;
  coverImage?: SanityImage;
  categories?: Category[] | null;
  tags?: string[] | null;
  author?: { name?: string; avatar?: SanityImage } | null;
  status?: "draft" | "published" | "archived";
  publishedAt?: string;
  featured?: boolean;
  excerpt?: LocaleValue;
  body?: LocaleValue;
  seo?: Seo;
};

/** Shape of ROUTE_INDEX_QUERY (only what sitemaps and static params need). */
type Indexing = { _updatedAt: string; noIndex: boolean; canonicalUrl?: string | null };
type Availability = { en: boolean; fr: boolean; nl: boolean; de: boolean };

export type RouteIndexData = {
  singletons: (Indexing & { _type: "homePage" | "aboutPage" | "faqPage" | "blogPage" | "contactInfo" })[];
  plans: (Indexing & Availability & { slugs: LocaleSlugs; title?: LocaleValue; price?: number; currency?: string })[];
  posts: (Indexing & Availability & { slugs: LocaleSlugs; title?: LocaleValue; publishedAt?: string })[];
};
