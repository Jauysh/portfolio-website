import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

// Legacy Satu.kz / Prom.ua e-commerce catalog URLs permanently removed
const LEGACY_STORE_PATH =
  /^\/(?:(?:kk|en|ru)\/)?(?:g\d+-|p\d+-|a\d+-|cp\d+-|product_list(?:\/|$))/i;

export default function proxy(req: NextRequest) {
  if (LEGACY_STORE_PATH.test(req.nextUrl.pathname)) {
    return new NextResponse("Gone", {
      status: 410,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Robots-Tag": "noindex",
        "Cache-Control": "public, max-age=86400, s-maxage=604800",
      },
    });
  }

  return intlMiddleware(req);
}

export const config = {
  matcher: [
    "/",
    "/(kk|en|ru)/:path*",
    "/((?!api|_next|_vercel|.*\\..*).*)",
  ],
};
