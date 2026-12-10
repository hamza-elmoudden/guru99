import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, LOCALE_COOKIE, LOCALES, isLocale } from "@/lib/i18n";

const BOT_UA = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|lighthouse|bingpreview|duckduckgo|baidu|yandex|semrush|ahrefs/i;

/**
 * `/`: redirects (307) to the visitor's saved language (NEXT_LOCALE cookie, set by the language switcher),
 * else the default language (the browser's language is ignored); crawlers always get the default language.
 * Other locale-less URLs (`/plans`) open in the default language.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;

  const url = request.nextUrl.clone();

  if (pathname === "/") {
    const isBot = BOT_UA.test(request.headers.get("user-agent") ?? "");
    const saved = request.cookies.get(LOCALE_COOKIE)?.value;
    const locale = !isBot && isLocale(saved) ? saved : DEFAULT_LOCALE;

    url.pathname = `/${locale}`;
    const res = NextResponse.redirect(url, 307);
    // The target depends on the visitor: never let a shared cache store it.
    res.headers.set("Cache-Control", "private, no-store");
    res.headers.set("Vary", "Cookie, User-Agent");
    return res;
  }

  url.pathname = `/${DEFAULT_LOCALE}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, API routes, metadata files and anything with a file extension (public/ assets).
  matcher: ["/((?!_next|api|sitemap.xml|robots.txt|favicon.ico|.*\\..*).*)"],
};
