import { NextResponse, type NextRequest } from "next/server";

function isPhone(request: NextRequest) {
  if (request.headers.get("sec-ch-ua-mobile") === "?1") return true;
  const agent = request.headers.get("user-agent") ?? "";
  return /Android|iPhone|iPod|iPad|Mobile|IEMobile|Opera Mini/i.test(agent);
}

function uncached(response: NextResponse) {
  response.headers.set("Cache-Control", "private, no-store, max-age=0, must-revalidate");
  response.headers.set("CDN-Cache-Control", "no-store");
  response.headers.set("Vercel-CDN-Cache-Control", "no-store");
  response.headers.set("Vary", "User-Agent, sec-ch-ua-mobile");
  return response;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/desktop" || pathname === "/mobile") {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return uncached(NextResponse.redirect(url, 307));
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-device", isPhone(request) ? "mobile" : "desktop");
  return uncached(NextResponse.next({ request: { headers: requestHeaders } }));
}

export const config = {
  matcher: ["/", "/desktop", "/mobile"],
};
