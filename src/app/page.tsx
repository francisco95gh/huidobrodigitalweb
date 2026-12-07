import { Suspense } from "react";
import { headers } from "next/headers";
import { DesktopSite } from "@/components/desktop/DesktopSite";
import { MobileSite } from "@/components/mobile/MobileSite";

function isPhone(requestHeaders: Headers) {
  const device = requestHeaders.get("x-device");
  if (device === "mobile") return true;
  if (device === "desktop") return false;
  if (requestHeaders.get("sec-ch-ua-mobile") === "?1") return true;
  const agent = requestHeaders.get("user-agent") ?? "";
  return /Android|iPhone|iPod|iPad|Mobile|IEMobile|Opera Mini/i.test(agent);
}

async function DeviceSite() {
  const requestHeaders = await headers();
  return isPhone(requestHeaders) ? <MobileSite /> : <DesktopSite />;
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <DeviceSite />
    </Suspense>
  );
}
