"use client";
import { usePathname, useRouter } from "next/navigation";
import { useCallback } from "react";

// Scroll to a section on the home page, or route home first when on another page.
export function useGoTo() {
  const pathname = usePathname();
  const router = useRouter();
  return useCallback(
    (target) => {
      if (!target) return;
      if (pathname === "/") {
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        else window.scrollTo({ top: 0, behavior: "smooth" });
        history.replaceState(null, "", `/#${target}`);
      } else {
        router.push(`/#${target}`);
      }
    },
    [pathname, router]
  );
}
