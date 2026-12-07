import { NextResponse, type NextRequest } from "next/server";

function isPhone(request: NextRequest) {
  if (request.headers.get("sec-ch-ua-mobile") === "?1") return true;
  const agent = request.headers.get("user-agent") ?? "";
  return /Android|iPhone|iPod|iPad|Mobile|IEMobile|Opera Mini/i.test(agent);
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = isPhone(request) ? "/mobile" : "/desktop";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: "/",
};
