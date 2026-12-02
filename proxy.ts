import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, LOCALE_COOKIE, LOCALES, isLocale, type Locale } from "@/lib/i18n";

const BOT_UA = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|lighthouse|bingpreview|duckduckgo|baidu|yandex|semrush|ahrefs/i;

/** Highest-weighted supported language in an Accept-Language header ("fr-BE,fr;q=0.9,en;q=0.8" → "fr"). */
function detectLocale(header: string | null): Locale {
  if (!header) return DEFAULT_LOCALE;
  const langs = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { lang: tag.trim().toLowerCase().split("-")[0], q: q ? Number(q.trim().slice(2)) || 0 : 1 };
    })
    .filter((l) => l.q > 0)
    .sort((a, b) => b.q - a.q);
  return langs.map((l) => l.lang).find(isLocale) ?? DEFAULT_LOCALE;
}

/**
 * `/`: redirects (307) to the visitor's saved language (NEXT_LOCALE cookie, set by the language switcher),
 * else the one detected from Accept-Language; crawlers always get the default language.
 * Other locale-less URLs (`/plans`) open in the default language.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;

  const url = request.nextUrl.clone();

  if (pathname === "/") {
    const isBot = BOT_UA.test(request.headers.get("user-agent") ?? "");
    const saved = request.cookies.get(LOCALE_COOKIE)?.value;
    const locale = isBot
      ? DEFAULT_LOCALE
      : isLocale(saved)
        ? saved
        : detectLocale(request.headers.get("accept-language"));

    url.pathname = `/${locale}`;
    const res = NextResponse.redirect(url, 307);
    // The target depends on the visitor: never let a shared cache store it.
    res.headers.set("Cache-Control", "private, no-store");
    res.headers.set("Vary", "Accept-Language, Cookie, User-Agent");
    if (!isBot && saved !== locale) {
      res.cookies.set(LOCALE_COOKIE, locale, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    }
    return res;
  }

  url.pathname = `/${DEFAULT_LOCALE}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, API routes, metadata files and anything with a file extension (public/ assets).
  matcher: ["/((?!_next|api|sitemap.xml|robots.txt|favicon.ico|.*\\..*).*)"],
};
