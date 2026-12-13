import type { LocaleKeywords, LocaleSlugs, LocaleValue } from "./sanity/types";

/** Must match SUPPORTED_LANGUAGES in the Studio (../sanit-iptv/schemaTypes/locale.ts). */
export const LOCALES = ["en", "fr", "nl", "de"] as const;
export type Locale = (typeof LOCALES)[number];

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** Studio's default (required) language — the fallback when a translation is missing. */
export const CONTENT_LOCALE: Locale = "en";

/** Language that locale-less URLs open in (NEXT_PUBLIC_SITE_LOCALE, default "nl"). */
export const DEFAULT_LOCALE: Locale = isLocale(process.env.NEXT_PUBLIC_SITE_LOCALE) ? process.env.NEXT_PUBLIC_SITE_LOCALE : "nl";

/** Cookie holding the visitor's chosen language (set by the language switcher and the `/` redirect in proxy.ts). */
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** Language names in their own language (language switcher, sitemap). */
export const LANGUAGE_NAMES: Record<Locale, string> = { en: "English", fr: "Français", nl: "Nederlands", de: "Deutsch" };

/** BCP 47 tags for Intl formatting. */
export const INTL_LOCALES: Record<Locale, string> = { en: "en-GB", fr: "fr-FR", nl: "nl-BE", de: "de-DE" };

/** Reads a Sanity localeString/localeText in `locale`, falling back to the default language, then any other. */
export function t(field: LocaleValue, locale: Locale): string {
  if (!field) return "";
  return field[locale] || field[CONTENT_LOCALE] || LOCALES.map((l) => field[l]).find(Boolean) || "";
}

/** Slug of a document in `locale`, falling back to the default language, then any other. */
export function slugFor(slugs: LocaleSlugs | null | undefined, locale: Locale): string {
  if (!slugs) return "";
  return slugs[locale] || slugs[CONTENT_LOCALE] || LOCALES.map((l) => slugs[l]).find(Boolean) || "";
}

/** Splits comma- or newline-separated keyword text; tag lists pass through the same cleanup. */
function splitKeywords(value: string | string[] | undefined): string[] {
  const list = typeof value === "string" ? value.split(/[,\n]/) : (value ?? []);
  return list.map((keyword) => keyword.trim()).filter(Boolean);
}

/** Keyword list in `locale` (default language as fallback). Accepts the legacy plain array. */
export function keywordsFor(keywords: LocaleKeywords | string[] | null | undefined, locale: Locale): string[] {
  if (!keywords) return [];
  if (Array.isArray(keywords)) return splitKeywords(keywords);
  const own = splitKeywords(keywords[locale]);
  return own.length ? own : splitKeywords(keywords[CONTENT_LOCALE]);
}

/** Prefixes an app path with the locale: ("fr", "/plans") → "/fr/plans", ("en", "/#plans") → "/en#plans". */
export function localePath(locale: Locale, path: string) {
  if (path === "/" || path === "") return `/${locale}`;
  if (path.startsWith("/#") || path.startsWith("/?")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

/**
 * Language that `x-default` and cross-language canonicals point to:
 * DEFAULT_LOCALE when the page exists in it, otherwise the first available one.
 */
export function preferredLocale(available: readonly Locale[]): Locale {
  return available.includes(DEFAULT_LOCALE) ? DEFAULT_LOCALE : (available[0] ?? DEFAULT_LOCALE);
}

/** hreflang values each language's URL is listed under (one language can serve several countries). */
const HREFLANGS: Record<Locale, readonly string[]> = {
  nl: ["nl-BE", "nl-NL"],
  fr: ["fr-BE", "fr-FR"],
  de: ["de-DE", "de-BE"],
  en: ["en"],
};

/**
 * hreflang → URL for the given languages, shared by page metadata and the XML sitemap.
 * `x-default` is the default language, matching where `/` redirects.
 */
export function hreflangMap(locales: readonly Locale[], url: (locale: Locale) => string): Record<string, string> {
  if (!locales.length) return {};
  const entries = locales.flatMap((l) => HREFLANGS[l].map((tag) => [tag, url(l)]));
  return Object.fromEntries([...entries, ["x-default", url(preferredLocale(locales))]]);
}

/** Matches a leading locale segment, e.g. "/fr" in "/fr/plans". */
export const LOCALE_PREFIX = new RegExp(`^/(${LOCALES.join("|")})(?=/|$)`);

/** Locale-less paths that differ by language, keyed by each language's path: "/plans/3-mois" → { de: "/plans/3-monate", … }. */
export type SlugPaths = Record<string, Record<Locale, string>>;

/** Swaps the locale segment of a pathname, and its slug when that differs by language (used by the language switcher). */
export function switchLocalePath(pathname: string, to: Locale, slugPaths: SlugPaths = {}) {
  const rest = pathname.replace(LOCALE_PREFIX, "");
  return `/${to}${slugPaths[rest]?.[to] ?? rest}`;
}

const dictionary = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      plans: "Plans",
      faq: "FAQ",
      blog: "Blog",
      contact: "Contact",
    },
    subscribeNow: "Subscribe Now",
    explorePlans: "Explore Plans",
    contactUs: "Contact Us",
    menu: "Menu",
    backToTop: "Back to top",
    hero: {
      live: "Live",
      oneMonth: "1 month",
      twelveMonths: "12 months",
      badge: "Professional IPTV Service",
      title: "Experience a World of Entertainment Without Limits",
      desc: "Enjoy thousands of live channels, movies, and series in stunning quality, anytime and anywhere.",
      stats: [
        ["31,500+", "Live Channels"],
        ["4K", "Picture Quality"],
        ["24/7", "Support"],
        ["99.9%", "Uptime"],
      ],
    },
    channelsLabel: "Channels included",
    alt: {
      hero: "IPTV Belgium: live Finnish TV channels, sports and movies on a Smart TV",
      channel: "{name} logo – live TV channel on IPTV Belgium",
      movie: "{name} poster – stream it with IPTV Belgium",
      plan: "{name} – IPTV Belgium subscription plan",
      post: "{name} – IPTV Belgium blog",
      section: "{name} – IPTV Belgium streaming service",
    },
    movies: {
      label: "Movies & Series",
      title: "Blockbusters and Hit Series",
      sub: "The latest films and the most popular series, ready to stream whenever you want.",
    },
    language: "Language",
    about: {
      label: "About Us",
      title: "An Entertainment Experience Like No Other",
      imageAlt: "IPTV Belgium streaming service on Smart TV, phone and tablet",
    },
    features: {
      label: "Why Choose Us",
      title: "Everything You Need in One Subscription",
      sub: "Live TV, movies, sports and series in sharp quality on every screen you own, backed by round-the-clock support.",
      items: [
        { stat: "31,500+ Channels", title: "Live TV Channels", text: "Access thousands of international, national, news, documentary, and entertainment networks from the US, UK, Europe, Middle East, and worldwide." },
        { stat: "60,000+ VOD", title: "Movies & TV Series", text: "Binge the latest box-office premieres, trending series, and classic cinema on demand with multi-language subtitles and Dolby Surround sound." },
        { stat: "PPV & 60 FPS", title: "Live Sports", text: "Never miss a goal or knockout. Watch top football leagues, Formula 1, UFC PPV events, NBA, and NFL in smooth 60fps feeds." },
        { stat: "4K UHD / HEVC", title: "HD & 4K Streaming", text: "Powered by H.265 HEVC compression and adaptive bitrate streaming so you enjoy razor-sharp 4K, Full HD, and HD playback on any internet speed." },
        { stat: "All Platforms", title: "Multi-Device Compatibility", text: "Stream effortlessly across Samsung & LG Smart TVs, Amazon Firestick, Apple TV, Android boxes, iOS, Windows, Mac, and MAG portals." },
        { stat: "EPG + Catch-Up", title: "24/7 Entertainment", text: "Non-stop round-the-clock streaming complete with a real-time Electronic Program Guide (EPG), 7-day TV catch-up, and dedicated 24/7 assistance." },
      ],
    },
    countries: {
      label: "IPTV Worldwide",
      title: "Watch IPTV From Any Country",
      sub: "Stream IPTV Belgium at home, on holiday or as an expat. Live TV channels, sports, movies and series on your Smart TV, phone or tablet, wherever you have internet.",
      more: "IPTV for viewers in these countries and many more",
    },
    testimonials: {
      label: "Testimonials",
      title: "Loved by Viewers Across Europe",
      sub: "What subscribers in France, the UK, Belgium, Spain, the Netherlands, Germany and Switzerland say about us.",
      averageRating: "average rating",
      countries: "countries",
      plan: "{n}-month plan",
      rating: "Rated {n} out of 5",
      items: [
        "Setup took five minutes on my Samsung TV. French channels are crystal clear and the replay feature is perfect for the evening news.",
        "Premier League every weekend without buffering, even in 4K. Support answered me on WhatsApp in a few minutes. Brilliant service.",
        "I watch Flemish and Dutch channels on my Firestick and the kids love the cartoons. Much cheaper than my old cable package.",
        "LaLiga and Champions League in perfect quality. The EPG makes it really easy to find everything.",
        "Works flawlessly on my Android box and phone. The movie library is huge and updated all the time. Highly recommended!",
        "Bundesliga, Formula 1 and tons of series in one place. Stable streams and fast activation right after payment.",
        "I use it in German and French and both work perfectly. Great picture quality and very friendly customer support.",
        "I tried one month first and upgraded to the yearly plan straight away. Ligue 1 and all my series, no more cable bill.",
        "Every match of the Six Nations and loads of BBC and ITV shows. Had a small setup question and they walked me through it.",
        "Great choice of French and Belgian channels. My parents use it too and find it very easy to use.",
        "We cut cable and don't miss it at all. Spanish channels, films for the family and a stable picture every day.",
        "Eredivisie, the news and all the Dutch series. Activation was instant and the picture is sharp.",
        "Huge VOD library with German subtitles. It runs on every device at home without any hiccups.",
        "Swiss and international channels in one subscription. Good value and quick help whenever I needed it.",
      ],
    },
    trial: {
      label: "Free Trial",
      title: "Try It Free for 24 Hours",
      sub: "Not sure yet? Test every channel, movie and match on your own devices before you pay. No card needed.",
      points: ["Full access to all channels & VOD", "No payment details required", "Activated within minutes"],
      cta: "Get my free 24h trial",
      note: "Send the form and we will send you your trial login.",
      popupBadge: "24h FREE",
      later: "No thanks",
      close: "Close",
    },
    plans: {
      label: "Plans",
      title: "Choose the Plan That Fits You",
      sub: "Enjoy the best streaming experience with flexible plans built around your needs.",
      bestSeller: "⭐ Best Seller",
      sold: "sold",
      save: "Save",
      showDetails: "Show details",
      hideDetails: "Hide details",
      prev: "Previous plans",
      next: "Next plans",
      empty: "Plans will be available soon.",
      oneTime: "One-time payment",
    },
    faq: {
      label: "FAQ",
      title: "Everything You Need to Know",
      empty: "No questions yet.",
    },
    blog: {
      label: "Blog",
      title: "News & Guides",
      readMore: "Read more",
      empty: "No articles published yet.",
      back: "← Back to blog",
      prev: "← Newer",
      next: "Older →",
      by: "by",
    },
    order: {
      title: "Order this plan",
      sub: "Leave your details and we will contact you to activate your subscription.",
      fullname: "Full name",
      phone: "Phone",
      phoneCode: "Country code",
      email: "Email",
      submit: "Place order",
      sending: "Sending…",
      success: "Thank you! Your order was received. We will contact you shortly.",
      whatsapp: "Message us on WhatsApp",
      waMessage: "New order\nPlan: {plan}\nFull name: {name}\nEmail: {email}",
      waSend: "Send my order on WhatsApp",
      back: "← All plans",
    },
    contact: {
      label: "Contact",
      title: "Get in Touch",
      sub: "Questions about a plan or setup? Send us a message and we will reply quickly.",
      fullname: "Full name",
      phone: "Phone",
      phoneCode: "Country code",
      email: "Email",
      subject: "Subject",
      message: "Message",
      submit: "Send message",
      sending: "Sending…",
      success: "Thank you! Your message was sent.",
      whatsapp: "WhatsApp",
      emailLabel: "Email",
      facebook: "Facebook",
      address: "Address",
      trialSubject: "Free 24h trial request",
      trialNote: "🎁 Free 24-hour trial request: fill in your details and we will send your trial login.",
      trialWaMessage: "Free 24h trial request\nFull name: {name}\nEmail: {email}",
      trialWaSend: "Send my trial request on WhatsApp",
    },
    form: {
      required: "Please fill in all required fields.",
      invalidEmail: "Please enter a valid email address.",
      invalidPhone: "Please enter a valid phone number.",
      failed: "Something went wrong. Please try again or contact us on WhatsApp.",
    },
    footer: {
      quickLinks: "Quick Links",
      devices: "Compatible Devices & Apps",
      newTab: "opens in a new tab",
      contact: "Contact Us",
      rights: "All rights reserved",
      tagline: "Unlimited Entertainment 🎬",
      sitemap: "Sitemap",
      policy: "Refund Policy",
      desc: "Premium IPTV with diverse content and effortless streaming on any screen.",
      ctaTitle: "Start watching in minutes",
      ctaText: "Pick a plan, get your login details and stream live TV, movies and series on any device.",
    },
    policy: {
      label: "Policy",
      title: "Delivery & Refund Policy",
      sub: "How you receive your subscription, the free trial, and how refunds work.",
      sections: [
        [
          "📩 Delivery",
          "IPTV Pro is a digital service: nothing is shipped. After your payment is confirmed, we send your activation code and setup instructions by email or WhatsApp. Delivery is free and usually takes a few minutes, at most 24 hours.",
        ],
        [
          "🎁 1-day free trial",
          "Before you buy, you can ask for a free 24-hour test so you can check the channels, picture quality and stability on your own devices. Contact us to request your trial.",
        ],
        [
          "💸 Refunds",
          "You can ask for a full refund within 6 days of your purchase. To request it, contact us by email or WhatsApp with your order details. Refunds are free and go back to your original payment method.",
        ],
        [
          "📞 Questions",
          "If anything is unclear, contact us and we will help you.",
        ],
      ],
    },
    sitemap: {
      label: "Sitemap",
      title: "Sitemap",
      sub: "Every page of our site in one place: plans, guides and help.",
      pages: "Pages",
      plans: "Plans",
      blog: "Blog articles",
      otherLanguage: "Not available in this language",
      updated: "Updated",
      xml: "XML sitemap",
    },
    notFound: {
      title: "Page not found",
      text: "The page you are looking for does not exist or was moved.",
      back: "Back to home",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      plans: "Forfaits",
      faq: "FAQ",
      blog: "Blog",
      contact: "Contact",
    },
    subscribeNow: "S'abonner",
    explorePlans: "Voir les forfaits",
    contactUs: "Nous contacter",
    menu: "Menu",
    backToTop: "Retour en haut",
    hero: {
      live: "En direct",
      oneMonth: "1 mois",
      twelveMonths: "12 mois",
      badge: "Service IPTV professionnel",
      title: "Un monde de divertissement sans limites",
      desc: "Profitez de milliers de chaînes en direct, de films et de séries en qualité exceptionnelle, à tout moment et partout.",
      stats: [
        ["31 500+", "Chaînes en direct"],
        ["4K", "Qualité d'image"],
        ["24/7", "Assistance"],
        ["99,9 %", "Disponibilité"],
      ],
    },
    channelsLabel: "Chaînes incluses",
    alt: {
      hero: "IPTV Belgium : chaînes TV en direct, sport et films sur une Smart TV",
      channel: "Logo {name} – chaîne TV en direct sur IPTV Belgium",
      movie: "Affiche de {name} – à regarder avec IPTV Belgium",
      plan: "{name} – forfait d'abonnement IPTV Belgium",
      post: "{name} – blog IPTV Belgium",
      section: "{name} – service de streaming IPTV Belgium",
    },
    movies: {
      label: "Films et séries",
      title: "Blockbusters et séries à succès",
      sub: "Les derniers films et les séries les plus populaires, prêts à être regardés quand vous le souhaitez.",
    },
    language: "Langue",
    about: {
      label: "À propos",
      title: "Une expérience de divertissement unique",
      imageAlt: "Service de streaming IPTV Belgium sur Smart TV, téléphone et tablette",
    },
    features: {
      label: "Pourquoi nous choisir",
      title: "Tout ce qu'il vous faut en un seul abonnement",
      sub: "TV en direct, films, sport et séries en haute qualité sur tous vos écrans, avec une assistance disponible 24 h/24.",
      items: [
        { stat: "31 500+ chaînes", title: "Chaînes TV en direct", text: "Accédez à des milliers de chaînes internationales et nationales d'info, de documentaires et de divertissement des États-Unis, du Royaume-Uni, d'Europe, du Moyen-Orient et du monde entier." },
        { stat: "60 000+ VOD", title: "Films et séries TV", text: "Enchaînez les dernières sorties ciné, les séries tendance et les grands classiques à la demande, avec sous-titres multilingues et son Dolby Surround." },
        { stat: "PPV & 60 FPS", title: "Sport en direct", text: "Ne manquez aucun but ni aucun KO. Suivez les grands championnats de football, la Formule 1, les événements UFC PPV, la NBA et la NFL en flux fluides à 60 fps." },
        { stat: "4K UHD / HEVC", title: "Streaming HD et 4K", text: "Grâce à la compression H.265 HEVC et au débit adaptatif, profitez d'une image 4K, Full HD et HD ultra nette avec n'importe quelle connexion." },
        { stat: "Toutes plateformes", title: "Compatible avec tous les appareils", text: "Regardez sans effort sur Smart TV Samsung et LG, Amazon Firestick, Apple TV, box Android, iOS, Windows, Mac et portails MAG." },
        { stat: "EPG + Replay", title: "Divertissement 24/7", text: "Du streaming non-stop 24 h/24 avec guide des programmes (EPG) en temps réel, replay sur 7 jours et assistance dédiée 24/7." },
      ],
    },
    countries: {
      label: "IPTV dans le monde",
      title: "Regardez l'IPTV depuis n'importe quel pays",
      sub: "Profitez d'IPTV Belgium chez vous, en vacances ou comme expatrié. Chaînes TV en direct, sport, films et séries sur Smart TV, téléphone ou tablette, partout où vous avez internet.",
      more: "L'IPTV pour les téléspectateurs de ces pays et de bien d'autres",
    },
    testimonials: {
      label: "Témoignages",
      title: "Adoré par les téléspectateurs partout en Europe",
      sub: "Ce que disent nos abonnés en France, au Royaume-Uni, en Belgique, en Espagne, aux Pays-Bas, en Allemagne et en Suisse.",
      averageRating: "note moyenne",
      countries: "pays",
      plan: "Formule {n} mois",
      rating: "Noté {n} sur 5",
      items: [
        "Installation en cinq minutes sur ma TV Samsung. Les chaînes françaises sont d'une netteté parfaite et le replay est idéal pour le journal du soir.",
        "La Premier League chaque week-end sans coupure, même en 4K. Le support m'a répondu sur WhatsApp en quelques minutes. Service génial.",
        "Je regarde les chaînes flamandes et néerlandaises sur mon Firestick et les enfants adorent les dessins animés. Bien moins cher que mon ancien câble.",
        "LaLiga et Ligue des champions en qualité parfaite. L'EPG permet de tout trouver très facilement.",
        "Fonctionne parfaitement sur ma box Android et mon téléphone. La vidéothèque est énorme et mise à jour en permanence. Je recommande !",
        "Bundesliga, Formule 1 et des tonnes de séries au même endroit. Flux stables et activation rapide juste après le paiement.",
        "Je l'utilise en allemand et en français, les deux fonctionnent parfaitement. Superbe qualité d'image et support très sympathique.",
        "J'ai testé un mois puis je suis passé directement à l'abonnement annuel. La Ligue 1 et toutes mes séries, plus de facture du câble.",
        "Tous les matchs du Tournoi des Six Nations et plein d'émissions de la BBC et d'ITV. Une petite question d'installation, ils m'ont guidé tout de suite.",
        "Très bon choix de chaînes françaises et belges. Mes parents l'utilisent aussi et le trouvent très simple.",
        "On a résilié le câble et il ne nous manque pas du tout. Chaînes espagnoles, films pour la famille et image stable tous les jours.",
        "L'Eredivisie, les infos et toutes les séries néerlandaises. Activation immédiate et image très nette.",
        "Énorme catalogue VOD avec sous-titres allemands. Ça tourne sur tous les appareils de la maison sans le moindre souci.",
        "Chaînes suisses et internationales dans un seul abonnement. Bon rapport qualité-prix et aide rapide à chaque fois.",
      ],
    },
    trial: {
      label: "Essai gratuit",
      title: "Essayez gratuitement pendant 24 heures",
      sub: "Pas encore convaincu ? Testez toutes les chaînes, films et matchs sur vos appareils avant de payer. Sans carte bancaire.",
      points: ["Accès complet aux chaînes et à la VOD", "Aucune donnée de paiement requise", "Activation en quelques minutes"],
      cta: "Obtenir mon essai gratuit 24 h",
      note: "Envoyez le formulaire et nous vous enverrons vos identifiants d'essai.",
      popupBadge: "24 h GRATUIT",
      later: "Non merci",
      close: "Fermer",
    },
    plans: {
      label: "Forfaits",
      title: "Choisissez le forfait qui vous convient",
      sub: "Profitez de la meilleure expérience de streaming avec des forfaits flexibles adaptés à vos besoins.",
      bestSeller: "⭐ Meilleure vente",
      sold: "vendus",
      save: "Économisez",
      showDetails: "Voir les détails",
      hideDetails: "Masquer les détails",
      prev: "Forfaits précédents",
      next: "Forfaits suivants",
      empty: "Les forfaits seront bientôt disponibles.",
      oneTime: "Paiement unique",
    },
    faq: {
      label: "FAQ",
      title: "Tout ce que vous devez savoir",
      empty: "Aucune question pour le moment.",
    },
    blog: {
      label: "Blog",
      title: "Actualités et guides",
      readMore: "Lire la suite",
      empty: "Aucun article publié pour le moment.",
      back: "← Retour au blog",
      prev: "← Plus récents",
      next: "Plus anciens →",
      by: "par",
    },
    order: {
      title: "Commander ce forfait",
      sub: "Laissez vos coordonnées et nous vous contacterons pour activer votre abonnement.",
      fullname: "Nom complet",
      phone: "Téléphone",
      phoneCode: "Indicatif pays",
      email: "E-mail",
      submit: "Passer la commande",
      sending: "Envoi…",
      success: "Merci ! Votre commande a bien été reçue. Nous vous contacterons très vite.",
      whatsapp: "Écrivez-nous sur WhatsApp",
      waMessage: "Nouvelle commande\nForfait : {plan}\nNom complet : {name}\nE-mail : {email}",
      waSend: "Envoyer ma commande sur WhatsApp",
      back: "← Tous les forfaits",
    },
    contact: {
      label: "Contact",
      title: "Contactez-nous",
      sub: "Une question sur un forfait ou l'installation ? Envoyez-nous un message, nous répondons rapidement.",
      fullname: "Nom complet",
      phone: "Téléphone",
      phoneCode: "Indicatif pays",
      email: "E-mail",
      subject: "Objet",
      message: "Message",
      submit: "Envoyer le message",
      sending: "Envoi…",
      success: "Merci ! Votre message a bien été envoyé.",
      whatsapp: "WhatsApp",
      emailLabel: "E-mail",
      facebook: "Facebook",
      address: "Adresse",
      trialSubject: "Demande d'essai gratuit 24 h",
      trialNote: "🎁 Demande d'essai gratuit de 24 heures : remplissez vos coordonnées et nous vous enverrons vos identifiants d'essai.",
      trialWaMessage: "Demande d'essai gratuit 24 h\nNom complet : {name}\nE-mail : {email}",
      trialWaSend: "Envoyer ma demande d'essai sur WhatsApp",
    },
    form: {
      required: "Veuillez remplir tous les champs obligatoires.",
      invalidEmail: "Veuillez saisir une adresse e-mail valide.",
      invalidPhone: "Veuillez saisir un numéro de téléphone valide.",
      failed: "Une erreur s'est produite. Réessayez ou contactez-nous sur WhatsApp.",
    },
    footer: {
      quickLinks: "Liens rapides",
      devices: "Appareils et applis compatibles",
      newTab: "s'ouvre dans un nouvel onglet",
      contact: "Nous contacter",
      rights: "Tous droits réservés",
      tagline: "Divertissement illimité 🎬",
      sitemap: "Plan du site",
      policy: "Politique de remboursement",
      desc: "IPTV premium avec un contenu varié et un streaming facile sur tous les écrans.",
      ctaTitle: "Commencez à regarder en quelques minutes",
      ctaText: "Choisissez un forfait, recevez vos identifiants et regardez la TV en direct, des films et des séries sur n'importe quel appareil.",
    },
    policy: {
      label: "Politique",
      title: "Politique de livraison et de remboursement",
      sub: "Comment vous recevez votre abonnement, l'essai gratuit et le fonctionnement des remboursements.",
      sections: [
        [
          "📩 Livraison",
          "IPTV Pro est un service numérique : rien n'est expédié. Une fois votre paiement confirmé, nous vous envoyons votre code d'activation et les instructions d'installation par e-mail ou WhatsApp. La livraison est gratuite et prend généralement quelques minutes, 24 heures au maximum.",
        ],
        [
          "🎁 Essai gratuit d'1 jour",
          "Avant d'acheter, vous pouvez demander un test gratuit de 24 heures pour vérifier les chaînes, la qualité d'image et la stabilité sur vos propres appareils. Contactez-nous pour demander votre essai.",
        ],
        [
          "💸 Remboursements",
          "Vous pouvez demander un remboursement intégral dans les 6 jours suivant votre achat. Pour cela, contactez-nous par e-mail ou WhatsApp avec les détails de votre commande. Le remboursement est gratuit et effectué sur votre moyen de paiement d'origine.",
        ],
        [
          "📞 Questions",
          "Si quelque chose n'est pas clair, contactez-nous et nous vous aiderons.",
        ],
      ],
    },
    sitemap: {
      label: "Plan du site",
      title: "Plan du site",
      sub: "Toutes les pages de notre site au même endroit : forfaits, guides et aide.",
      pages: "Pages",
      plans: "Forfaits",
      blog: "Articles du blog",
      otherLanguage: "Non disponible dans cette langue",
      updated: "Mis à jour",
      xml: "Plan du site XML",
    },
    notFound: {
      title: "Page introuvable",
      text: "La page que vous recherchez n'existe pas ou a été déplacée.",
      back: "Retour à l'accueil",
    },
  },
  nl: {
    nav: {
      home: "Home",
      about: "Over ons",
      plans: "Abonnementen",
      faq: "FAQ",
      blog: "Blog",
      contact: "Contact",
    },
    subscribeNow: "Nu abonneren",
    explorePlans: "Bekijk abonnementen",
    contactUs: "Contacteer ons",
    menu: "Menu",
    backToTop: "Terug naar boven",
    hero: {
      live: "Live",
      oneMonth: "1 maand",
      twelveMonths: "12 maanden",
      badge: "Professionele IPTV-dienst",
      title: "Beleef een wereld van entertainment zonder grenzen",
      desc: "Geniet van duizenden live zenders, films en series in prachtige kwaliteit, altijd en overal.",
      stats: [
        ["31.500+", "Live zenders"],
        ["4K", "Beeldkwaliteit"],
        ["24/7", "Support"],
        ["99,9%", "Uptime"],
      ],
    },
    channelsLabel: "Inbegrepen zenders",
    alt: {
      hero: "IPTV België: live tv-zenders, sport en films op een smart-tv",
      channel: "Logo {name} – live tv-zender op IPTV België",
      movie: "Poster van {name} – kijk met IPTV België",
      plan: "{name} – IPTV België-abonnement",
      post: "{name} – IPTV België-blog",
      section: "{name} – IPTV België-streamingdienst",
    },
    movies: {
      label: "Films en series",
      title: "Kaskrakers en topseries",
      sub: "De nieuwste films en populairste series, klaar om te streamen wanneer jij wilt.",
    },
    language: "Taal",
    about: {
      label: "Over ons",
      title: "Een entertainmentervaring als geen ander",
      imageAlt: "IPTV België-streamingdienst op smart-tv, smartphone en tablet",
    },
    features: {
      label: "Waarom voor ons kiezen",
      title: "Alles wat je nodig hebt in één abonnement",
      sub: "Live tv, films, sport en series in scherpe kwaliteit op al je schermen, met support die dag en nacht klaarstaat.",
      items: [
        { stat: "31.500+ zenders", title: "Live tv-zenders", text: "Toegang tot duizenden internationale en nationale nieuws-, documentaire- en entertainmentzenders uit de VS, het VK, Europa, het Midden-Oosten en de rest van de wereld." },
        { stat: "60.000+ VOD", title: "Films en tv-series", text: "Bingewatch de nieuwste bioscooppremières, trending series en klassiekers op aanvraag, met meertalige ondertitels en Dolby Surround-geluid." },
        { stat: "PPV & 60 FPS", title: "Live sport", text: "Mis geen enkel doelpunt of knock-out. Volg de topcompetities in het voetbal, Formule 1, UFC PPV-events, NBA en NFL in vloeiende 60fps-streams." },
        { stat: "4K UHD / HEVC", title: "HD- en 4K-streaming", text: "Dankzij H.265 HEVC-compressie en adaptieve bitrate geniet je van haarscherpe 4K-, Full HD- en HD-beelden op elke internetsnelheid." },
        { stat: "Alle platformen", title: "Werkt op elk toestel", text: "Stream moeiteloos op Samsung- en LG-smart-tv's, Amazon Firestick, Apple TV, Android-boxen, iOS, Windows, Mac en MAG-portalen." },
        { stat: "EPG + Catch-up", title: "24/7 entertainment", text: "Non-stop streaming, de klok rond, met een realtime elektronische programmagids (EPG), 7 dagen terugkijken en toegewijde support 24/7." },
      ],
    },
    countries: {
      label: "IPTV wereldwijd",
      title: "IPTV kijken vanuit elk land",
      sub: "Stream IPTV Belgium thuis, op vakantie of als expat. Live tv-zenders, sport, films en series op uw smart-tv, telefoon of tablet, overal waar u internet hebt.",
      more: "IPTV voor kijkers in deze landen en nog veel meer",
    },
    testimonials: {
      label: "Ervaringen",
      title: "Geliefd bij kijkers in heel Europa",
      sub: "Wat abonnees in Frankrijk, het VK, België, Spanje, Nederland, Duitsland en Zwitserland over ons zeggen.",
      averageRating: "gemiddelde score",
      countries: "landen",
      plan: "{n} maanden",
      rating: "Beoordeeld met {n} van de 5",
      items: [
        "Installatie duurde vijf minuten op mijn Samsung-tv. De Franse zenders zijn haarscherp en terugkijken is perfect voor het avondnieuws.",
        "Elk weekend Premier League zonder haperen, zelfs in 4K. De support antwoordde binnen enkele minuten via WhatsApp. Top service.",
        "Ik kijk Vlaamse en Nederlandse zenders op mijn Firestick en de kinderen zijn dol op de tekenfilms. Veel goedkoper dan mijn oude kabelabonnement.",
        "LaLiga en Champions League in perfecte kwaliteit. Met de EPG vind je alles heel makkelijk terug.",
        "Werkt vlekkeloos op mijn Android-box en telefoon. De filmbibliotheek is enorm en wordt constant bijgewerkt. Echt een aanrader!",
        "Bundesliga, Formule 1 en heel veel series op één plek. Stabiele streams en snelle activatie direct na betaling.",
        "Ik gebruik het in het Duits en het Frans en beide werken perfect. Prachtige beeldkwaliteit en zeer vriendelijke klantenservice.",
        "Eerst een maand getest en meteen overgestapt op het jaarabonnement. Ligue 1 en al mijn series, geen kabelrekening meer.",
        "Elke wedstrijd van de Six Nations en veel programma's van BBC en ITV. Bij een kleine installatievraag hielpen ze me meteen.",
        "Ruime keuze aan Franse en Belgische zenders. Mijn ouders gebruiken het ook en vinden het heel eenvoudig.",
        "We hebben de kabel opgezegd en missen hem helemaal niet. Spaanse zenders, films voor het gezin en elke dag een stabiel beeld.",
        "Eredivisie, het nieuws en alle Nederlandse series. Activatie was direct en het beeld is scherp.",
        "Enorme VOD-bibliotheek met Duitse ondertitels. Draait zonder haperen op elk apparaat in huis.",
        "Zwitserse en internationale zenders in één abonnement. Goede prijs en snelle hulp wanneer ik die nodig had.",
      ],
    },
    trial: {
      label: "Gratis proef",
      title: "Probeer 24 uur gratis",
      sub: "Nog niet zeker? Test alle zenders, films en wedstrijden op je eigen toestellen voordat je betaalt. Geen kaart nodig.",
      points: ["Volledige toegang tot alle zenders & VOD", "Geen betaalgegevens nodig", "Binnen enkele minuten geactiveerd"],
      cta: "Vraag mijn gratis 24u-proef aan",
      note: "Verstuur het formulier en we sturen je je proeflogin.",
      popupBadge: "24 u GRATIS",
      later: "Nee, bedankt",
      close: "Sluiten",
    },
    plans: {
      label: "Abonnementen",
      title: "Kies het abonnement dat bij je past",
      sub: "Geniet van de beste streamingervaring met flexibele abonnementen op maat van jouw wensen.",
      bestSeller: "⭐ Bestseller",
      sold: "verkocht",
      save: "Bespaar",
      showDetails: "Details tonen",
      hideDetails: "Details verbergen",
      prev: "Vorige abonnementen",
      next: "Volgende abonnementen",
      empty: "Abonnementen zijn binnenkort beschikbaar.",
      oneTime: "Eenmalige betaling",
    },
    faq: {
      label: "FAQ",
      title: "Alles wat je moet weten",
      empty: "Nog geen vragen.",
    },
    blog: {
      label: "Blog",
      title: "Nieuws en handleidingen",
      readMore: "Lees meer",
      empty: "Nog geen artikels gepubliceerd.",
      back: "← Terug naar de blog",
      prev: "← Nieuwer",
      next: "Ouder →",
      by: "door",
    },
    order: {
      title: "Bestel dit abonnement",
      sub: "Laat je gegevens achter en we nemen contact met je op om je abonnement te activeren.",
      fullname: "Volledige naam",
      phone: "Telefoon",
      phoneCode: "Landcode",
      email: "E-mail",
      submit: "Bestelling plaatsen",
      sending: "Verzenden…",
      success: "Bedankt! We hebben je bestelling ontvangen en nemen snel contact met je op.",
      whatsapp: "Stuur ons een bericht op WhatsApp",
      waMessage: "Nieuwe bestelling\nAbonnement: {plan}\nVolledige naam: {name}\nE-mail: {email}",
      waSend: "Stuur mijn bestelling via WhatsApp",
      back: "← Alle abonnementen",
    },
    contact: {
      label: "Contact",
      title: "Neem contact op",
      sub: "Vragen over een abonnement of de installatie? Stuur ons een bericht en we antwoorden snel.",
      fullname: "Volledige naam",
      phone: "Telefoon",
      phoneCode: "Landcode",
      email: "E-mail",
      subject: "Onderwerp",
      message: "Bericht",
      submit: "Bericht verzenden",
      sending: "Verzenden…",
      success: "Bedankt! Je bericht is verzonden.",
      whatsapp: "WhatsApp",
      emailLabel: "E-mail",
      facebook: "Facebook",
      address: "Adres",
      trialSubject: "Aanvraag gratis 24u-proef",
      trialNote: "🎁 Aanvraag gratis proef van 24 uur: vul je gegevens in en we sturen je je proeflogin.",
      trialWaMessage: "Aanvraag gratis proef van 24 u\nVolledige naam: {name}\nE-mail: {email}",
      trialWaSend: "Stuur mijn proefaanvraag via WhatsApp",
    },
    form: {
      required: "Vul alle verplichte velden in.",
      invalidEmail: "Vul een geldig e-mailadres in.",
      invalidPhone: "Vul een geldig telefoonnummer in.",
      failed: "Er ging iets mis. Probeer het opnieuw of contacteer ons via WhatsApp.",
    },
    footer: {
      quickLinks: "Snelle links",
      devices: "Compatibele apparaten en apps",
      newTab: "opent in een nieuw tabblad",
      contact: "Contacteer ons",
      rights: "Alle rechten voorbehouden",
      tagline: "Onbeperkt entertainment 🎬",
      sitemap: "Sitemap",
      policy: "Terugbetalingsbeleid",
      desc: "Premium IPTV met gevarieerde content en moeiteloos streamen op elk scherm.",
      ctaTitle: "Begin binnen enkele minuten met kijken",
      ctaText: "Kies een abonnement, ontvang je inloggegevens en kijk live tv, films en series op elk toestel.",
    },
    policy: {
      label: "Beleid",
      title: "Leverings- en terugbetalingsbeleid",
      sub: "Hoe je je abonnement ontvangt, de gratis proefperiode en hoe terugbetalingen werken.",
      sections: [
        [
          "📩 Levering",
          "IPTV Pro is een digitale dienst: er wordt niets verzonden. Zodra je betaling is bevestigd, sturen we je activeringscode en installatie-instructies via e-mail of WhatsApp. Levering is gratis en duurt meestal enkele minuten, maximaal 24 uur.",
        ],
        [
          "🎁 1 dag gratis proberen",
          "Voor je koopt, kun je een gratis test van 24 uur aanvragen om de zenders, beeldkwaliteit en stabiliteit op je eigen toestellen te controleren. Contacteer ons om je proefperiode aan te vragen.",
        ],
        [
          "💸 Terugbetalingen",
          "Je kunt binnen 6 dagen na je aankoop een volledige terugbetaling aanvragen. Contacteer ons daarvoor via e-mail of WhatsApp met je bestelgegevens. Terugbetalingen zijn gratis en gebeuren via je oorspronkelijke betaalmethode.",
        ],
        [
          "📞 Vragen",
          "Is er iets niet duidelijk? Contacteer ons en we helpen je verder.",
        ],
      ],
    },
    sitemap: {
      label: "Sitemap",
      title: "Sitemap",
      sub: "Alle pagina's van onze site op één plek: abonnementen, handleidingen en hulp.",
      pages: "Pagina's",
      plans: "Abonnementen",
      blog: "Blogartikels",
      otherLanguage: "Niet beschikbaar in deze taal",
      updated: "Bijgewerkt",
      xml: "XML-sitemap",
    },
    notFound: {
      title: "Pagina niet gevonden",
      text: "De pagina die je zoekt bestaat niet of werd verplaatst.",
      back: "Terug naar home",
    },
  },
  de: {
    nav: {
      home: "Startseite",
      about: "Über uns",
      plans: "Pakete",
      faq: "FAQ",
      blog: "Blog",
      contact: "Kontakt",
    },
    subscribeNow: "Jetzt abonnieren",
    explorePlans: "Pakete ansehen",
    contactUs: "Kontakt aufnehmen",
    menu: "Menü",
    backToTop: "Nach oben",
    hero: {
      live: "Live",
      oneMonth: "1 Monat",
      twelveMonths: "12 Monate",
      badge: "Professioneller IPTV-Dienst",
      title: "Erleben Sie grenzenlose Unterhaltung",
      desc: "Genießen Sie Tausende Live-Sender, Filme und Serien in beeindruckender Qualität – jederzeit und überall.",
      stats: [
        ["31.500+", "Live-Sender"],
        ["4K", "Bildqualität"],
        ["24/7", "Support"],
        ["99,9 %", "Verfügbarkeit"],
      ],
    },
    channelsLabel: "Enthaltene Sender",
    alt: {
      hero: "IPTV Deutschland: Live-TV-Sender, Sport und Filme auf einem Smart-TV",
      channel: "{name} Logo – Live-TV-Sender bei IPTV Deutschland",
      movie: "{name} Poster – mit IPTV Deutschland streamen",
      plan: "{name} – IPTV Deutschland Abo-Paket",
      post: "{name} – IPTV Deutschland Blog",
      section: "{name} – IPTV Deutschland Streaming-Dienst",
    },
    movies: {
      label: "Filme & Serien",
      title: "Blockbuster und Erfolgsserien",
      sub: "Die neuesten Filme und beliebtesten Serien, bereit zum Streamen, wann immer Sie möchten.",
    },
    language: "Sprache",
    about: {
      label: "Über uns",
      title: "Ein einzigartiges Unterhaltungserlebnis",
      imageAlt: "IPTV Deutschland Streaming-Dienst auf Smart-TV, Smartphone und Tablet",
    },
    features: {
      label: "Warum wir",
      title: "Alles, was Sie brauchen, in einem Abo",
      sub: "Live-TV, Filme, Sport und Serien in gestochen scharfer Qualität auf all Ihren Bildschirmen – mit Support rund um die Uhr.",
      items: [
        { stat: "31.500+ Sender", title: "Live-TV-Sender", text: "Zugriff auf Tausende internationale und nationale Nachrichten-, Dokumentar- und Unterhaltungssender aus den USA, Großbritannien, Europa, dem Nahen Osten und der ganzen Welt." },
        { stat: "60.000+ VOD", title: "Filme & TV-Serien", text: "Streamen Sie die neuesten Kinopremieren, angesagte Serien und Klassiker auf Abruf – mit mehrsprachigen Untertiteln und Dolby-Surround-Sound." },
        { stat: "PPV & 60 FPS", title: "Live-Sport", text: "Verpassen Sie kein Tor und keinen K.o. Verfolgen Sie Top-Fußballligen, Formel 1, UFC-PPV-Events, NBA und NFL in flüssigen 60-fps-Streams." },
        { stat: "4K UHD / HEVC", title: "HD- & 4K-Streaming", text: "Dank H.265-HEVC-Kompression und adaptiver Bitrate genießen Sie gestochen scharfes 4K-, Full-HD- und HD-Bild bei jeder Internetgeschwindigkeit." },
        { stat: "Alle Plattformen", title: "Auf allen Geräten", text: "Streamen Sie mühelos auf Samsung- und LG-Smart-TVs, Amazon Firestick, Apple TV, Android-Boxen, iOS, Windows, Mac und MAG-Portalen." },
        { stat: "EPG + Catch-up", title: "Unterhaltung rund um die Uhr", text: "Streaming ohne Pause, rund um die Uhr – mit Echtzeit-Programmführer (EPG), 7 Tagen Catch-up-TV und persönlichem Support 24/7." },
      ],
    },
    countries: {
      label: "IPTV weltweit",
      title: "IPTV in jedem Land schauen",
      sub: "Streamen Sie IPTV Belgium zu Hause, im Urlaub oder als Expat. Live-TV-Sender, Sport, Filme und Serien auf Smart-TV, Handy oder Tablet, überall mit Internet.",
      more: "IPTV für Zuschauer in diesen und vielen weiteren Ländern",
    },
    testimonials: {
      label: "Kundenstimmen",
      title: "Beliebt bei Zuschauern in ganz Europa",
      sub: "Was Abonnenten in Frankreich, Großbritannien, Belgien, Spanien, den Niederlanden, Deutschland und der Schweiz über uns sagen.",
      averageRating: "Durchschnittsbewertung",
      countries: "Länder",
      plan: "{n}-Monats-Paket",
      rating: "Mit {n} von 5 bewertet",
      items: [
        "Die Einrichtung auf meinem Samsung-TV dauerte fünf Minuten. Die französischen Sender sind gestochen scharf und die Replay-Funktion ist perfekt für die Abendnachrichten.",
        "Jedes Wochenende Premier League ohne Ruckeln, sogar in 4K. Der Support hat mir in wenigen Minuten auf WhatsApp geantwortet. Super Service.",
        "Ich schaue flämische und niederländische Sender auf meinem Firestick und die Kinder lieben die Zeichentrickfilme. Viel günstiger als mein altes Kabelpaket.",
        "LaLiga und Champions League in perfekter Qualität. Mit dem EPG findet man alles ganz einfach.",
        "Läuft einwandfrei auf meiner Android-Box und meinem Handy. Die Filmbibliothek ist riesig und wird ständig aktualisiert. Sehr empfehlenswert!",
        "Bundesliga, Formel 1 und unzählige Serien an einem Ort. Stabile Streams und schnelle Aktivierung direkt nach der Zahlung.",
        "Ich nutze es auf Deutsch und Französisch, beides funktioniert perfekt. Tolle Bildqualität und sehr freundlicher Kundensupport.",
        "Erst einen Monat getestet und sofort auf das Jahresabo umgestiegen. Ligue 1 und alle meine Serien, keine Kabelrechnung mehr.",
        "Jedes Spiel der Six Nations und viele Sendungen von BBC und ITV. Bei einer kleinen Einrichtungsfrage haben sie mir sofort geholfen.",
        "Große Auswahl an französischen und belgischen Sendern. Meine Eltern nutzen es auch und finden es sehr einfach.",
        "Wir haben das Kabel gekündigt und vermissen es kein bisschen. Spanische Sender, Filme für die Familie und jeden Tag ein stabiles Bild.",
        "Eredivisie, Nachrichten und alle niederländischen Serien. Die Aktivierung ging sofort und das Bild ist scharf.",
        "Riesige VOD-Bibliothek mit deutschen Untertiteln. Läuft auf jedem Gerät im Haus ohne Probleme.",
        "Schweizer und internationale Sender in einem Abo. Gutes Preis-Leistungs-Verhältnis und schnelle Hilfe, wann immer ich sie brauchte.",
      ],
    },
    trial: {
      label: "Gratis-Test",
      title: "24 Stunden kostenlos testen",
      sub: "Noch unsicher? Teste alle Sender, Filme und Spiele auf deinen eigenen Geräten, bevor du bezahlst. Keine Karte nötig.",
      points: ["Voller Zugriff auf alle Sender & VOD", "Keine Zahlungsdaten erforderlich", "In wenigen Minuten aktiviert"],
      cta: "Meinen kostenlosen 24h-Test holen",
      note: "Sende das Formular ab und wir schicken dir deine Test-Zugangsdaten.",
      popupBadge: "24 Std. GRATIS",
      later: "Nein, danke",
      close: "Schließen",
    },
    plans: {
      label: "Pakete",
      title: "Wählen Sie das passende Paket",
      sub: "Genießen Sie das beste Streaming-Erlebnis mit flexiblen Paketen, die auf Ihre Bedürfnisse zugeschnitten sind.",
      bestSeller: "⭐ Bestseller",
      sold: "verkauft",
      save: "Sparen Sie",
      showDetails: "Details anzeigen",
      hideDetails: "Details ausblenden",
      prev: "Vorherige Pakete",
      next: "Nächste Pakete",
      empty: "Pakete sind bald verfügbar.",
      oneTime: "Einmalzahlung",
    },
    faq: {
      label: "FAQ",
      title: "Alles, was Sie wissen müssen",
      empty: "Noch keine Fragen.",
    },
    blog: {
      label: "Blog",
      title: "News & Ratgeber",
      readMore: "Weiterlesen",
      empty: "Noch keine Artikel veröffentlicht.",
      back: "← Zurück zum Blog",
      prev: "← Neuere",
      next: "Ältere →",
      by: "von",
    },
    order: {
      title: "Dieses Paket bestellen",
      sub: "Hinterlassen Sie Ihre Daten und wir melden uns, um Ihr Abo zu aktivieren.",
      fullname: "Vollständiger Name",
      phone: "Telefon",
      phoneCode: "Ländervorwahl",
      email: "E-Mail",
      submit: "Bestellung aufgeben",
      sending: "Wird gesendet…",
      success: "Vielen Dank! Ihre Bestellung ist eingegangen. Wir melden uns in Kürze.",
      whatsapp: "Schreiben Sie uns auf WhatsApp",
      waMessage: "Neue Bestellung\nPaket: {plan}\nVollständiger Name: {name}\nE-Mail: {email}",
      waSend: "Bestellung per WhatsApp senden",
      back: "← Alle Pakete",
    },
    contact: {
      label: "Kontakt",
      title: "Kontakt aufnehmen",
      sub: "Fragen zu einem Paket oder zur Einrichtung? Schreiben Sie uns, wir antworten schnell.",
      fullname: "Vollständiger Name",
      phone: "Telefon",
      phoneCode: "Ländervorwahl",
      email: "E-Mail",
      subject: "Betreff",
      message: "Nachricht",
      submit: "Nachricht senden",
      sending: "Wird gesendet…",
      success: "Vielen Dank! Ihre Nachricht wurde gesendet.",
      whatsapp: "WhatsApp",
      emailLabel: "E-Mail",
      facebook: "Facebook",
      address: "Adresse",
      trialSubject: "Anfrage kostenloser 24h-Test",
      trialNote: "🎁 Anfrage für einen kostenlosen 24-Stunden-Test: Gib deine Daten ein und wir senden dir deine Test-Zugangsdaten.",
      trialWaMessage: "Anfrage kostenloser 24-Std.-Test\nVollständiger Name: {name}\nE-Mail: {email}",
      trialWaSend: "Testanfrage per WhatsApp senden",
    },
    form: {
      required: "Bitte füllen Sie alle Pflichtfelder aus.",
      invalidEmail: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      invalidPhone: "Bitte geben Sie eine gültige Telefonnummer ein.",
      failed: "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder kontaktieren Sie uns über WhatsApp.",
    },
    footer: {
      quickLinks: "Schnellzugriff",
      devices: "Kompatible Geräte & Apps",
      newTab: "öffnet in neuem Tab",
      contact: "Kontakt",
      rights: "Alle Rechte vorbehalten",
      tagline: "Grenzenlose Unterhaltung 🎬",
      sitemap: "Sitemap",
      policy: "Rückerstattungsrichtlinie",
      desc: "Premium-IPTV mit vielfältigen Inhalten und mühelosem Streaming auf jedem Bildschirm.",
      ctaTitle: "In wenigen Minuten loslegen",
      ctaText: "Paket wählen, Zugangsdaten erhalten und Live-TV, Filme und Serien auf jedem Gerät streamen.",
    },
    policy: {
      label: "Richtlinie",
      title: "Liefer- und Rückerstattungsrichtlinie",
      sub: "Wie Sie Ihr Abo erhalten, der kostenlose Test und wie Rückerstattungen funktionieren.",
      sections: [
        [
          "📩 Lieferung",
          "IPTV Pro ist ein digitaler Dienst: Es wird nichts verschickt. Sobald Ihre Zahlung bestätigt ist, senden wir Ihnen Ihren Aktivierungscode und die Einrichtungsanleitung per E-Mail oder WhatsApp. Die Lieferung ist kostenlos und dauert meist nur wenige Minuten, höchstens 24 Stunden.",
        ],
        [
          "🎁 1 Tag kostenlos testen",
          "Vor dem Kauf können Sie einen kostenlosen 24-Stunden-Test anfordern, um Sender, Bildqualität und Stabilität auf Ihren eigenen Geräten zu prüfen. Kontaktieren Sie uns, um Ihren Test anzufordern.",
        ],
        [
          "💸 Rückerstattungen",
          "Sie können innerhalb von 6 Tagen nach dem Kauf eine vollständige Rückerstattung beantragen. Kontaktieren Sie uns dazu per E-Mail oder WhatsApp mit Ihren Bestelldaten. Die Rückerstattung ist kostenlos und erfolgt über Ihre ursprüngliche Zahlungsmethode.",
        ],
        [
          "📞 Fragen",
          "Wenn etwas unklar ist, kontaktieren Sie uns – wir helfen Ihnen gerne.",
        ],
      ],
    },
    sitemap: {
      label: "Sitemap",
      title: "Sitemap",
      sub: "Alle Seiten unserer Website an einem Ort: Pakete, Ratgeber und Hilfe.",
      pages: "Seiten",
      plans: "Pakete",
      blog: "Blogartikel",
      otherLanguage: "In dieser Sprache nicht verfügbar",
      updated: "Aktualisiert",
      xml: "XML-Sitemap",
    },
    notFound: {
      title: "Seite nicht gefunden",
      text: "Die gesuchte Seite existiert nicht oder wurde verschoben.",
      back: "Zur Startseite",
    },
  },
} as const;

type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? readonly Widen<U>[] : { [K in keyof T]: Widen<T[K]> };
export type Dict = Widen<(typeof dictionary)["en"]>;

export function getDict(locale: Locale): Dict {
  return dictionary[locale];
}

/** Fills an `alt` template from the dictionary, e.g. altText(ui.alt.movie, "Titanic"). */
export function altText(template: string, name: string) {
  return template.replaceAll("{name}", name);
}
