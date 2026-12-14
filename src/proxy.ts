import { NextResponse, type NextRequest } from "next/server";
import {
  DEFAULT_LOCALE,
  hasLocale,
  LOCALE_COOKIE_NAME,
  LOCALES,
  type Locale,
} from "@/i18n/config";

function resolvePreferredLocale(request: NextRequest): Locale {
  const cookieLocale = request.cookies.get(LOCALE_COOKIE_NAME)?.value;
  if (cookieLocale && hasLocale(cookieLocale)) {
    return cookieLocale;
  }

  const acceptLanguage = request.headers.get("accept-language");
  if (!acceptLanguage) {
    return DEFAULT_LOCALE;
  }

  const ranked = acceptLanguage
    .split(",")
    .map((entry) => {
      const [rawTag, rawQ] = entry.trim().split(";q=");
      const quality = rawQ ? Number.parseFloat(rawQ) : 1;
      return {
        tag: rawTag.toLowerCase(),
        q: Number.isNaN(quality) ? 0 : quality,
      };
    })
    .sort((a, b) => b.q - a.q);

  for (const { tag } of ranked) {
    if (hasLocale(tag)) {
      return tag;
    }
    const base = tag.split("-")[0];
    if (base && hasLocale(base)) {
      return base;
    }
  }

  return DEFAULT_LOCALE;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocalePrefix = LOCALES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );
  if (hasLocalePrefix) {
    return NextResponse.next();
  }

  const locale = resolvePreferredLocale(request);
  const targetUrl = request.nextUrl.clone();
  targetUrl.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;

  return NextResponse.redirect(targetUrl);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|api|icon\\.svg|favicon\\.ico|.*\\..*).*)",
  ],
};

