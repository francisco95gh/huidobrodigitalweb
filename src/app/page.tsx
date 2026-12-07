import { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

async function DeviceRedirect() {
  const requestHeaders = await headers();
  const agent = requestHeaders.get("user-agent") ?? "";
  const phone =
    requestHeaders.get("sec-ch-ua-mobile") === "?1" ||
    /Android|iPhone|iPod|iPad|Mobile|IEMobile|Opera Mini/i.test(agent);
  redirect(phone ? "/mobile" : "/desktop");
  return null;
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <DeviceRedirect />
    </Suspense>
  );
}
