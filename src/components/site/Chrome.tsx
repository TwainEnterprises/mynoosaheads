"use client";

/**
 * The site chrome, kept off the mock pages so a mock can be judged on its
 * own without the current site's header and footer around it.
 */
import { usePathname } from "next/navigation";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

export function Chrome() {
  const pathname = usePathname() ?? "";
  if (pathname.startsWith("/mock")) return null;
  return (
    <>
      <SiteHeader />
      <SiteFooter />
    </>
  );
}
