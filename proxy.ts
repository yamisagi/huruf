import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const GEO_LANG_COOKIE = "huruf-geo-lang";

function isTurkishPreferred(acceptLanguage: string): boolean {
  if (!acceptLanguage.trim()) return false;

  let bestLang = "";
  let bestQ = -1;

  for (const part of acceptLanguage.split(",")) {
    const [rawTag, ...params] = part.trim().split(";");
    const tag = rawTag?.trim().toLowerCase();
    if (!tag) continue;

    let q = 1;
    for (const param of params) {
      const [key, val] = param.trim().split("=");
      if (key?.trim().toLowerCase() === "q" && val !== undefined) {
        const parsed = Number.parseFloat(val);
        if (!Number.isNaN(parsed)) {
          q = parsed;
        }
      }
    }

    if (q > bestQ) {
      bestQ = q;
      bestLang = tag;
    }
  }

  return bestLang === "tr" || bestLang.startsWith("tr-");
}

export function proxy(request: NextRequest) {
  const country = request.headers.get("x-vercel-ip-country");
  let detectedLang: "tr" | "en" = "en";

  if (country) {
    detectedLang = country.toUpperCase() === "TR" ? "tr" : "en";
  } else {
    const acceptLanguage = request.headers.get("accept-language") ?? "";
    detectedLang = isTurkishPreferred(acceptLanguage) ? "tr" : "en";
  }

  const response = NextResponse.next();
  response.cookies.set(GEO_LANG_COOKIE, detectedLang, {
    path: "/",
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
    httpOnly: false,
  });

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
