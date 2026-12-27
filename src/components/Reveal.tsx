"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// One observer for the whole page. Elements marked `data-reveal` start hidden (see
// globals.scss) and are shown once, the first time they scroll into view.
export function RevealObserver() {
  const pathname = usePathname();

  // biome-ignore lint/correctness/useExhaustiveDependencies: a new path means new elements to watch
  useEffect(() => {
    const targets = document.querySelectorAll("[data-reveal]:not([data-revealed])");
    const show = (element: Element) => element.setAttribute("data-revealed", "");

    if (!("IntersectionObserver" in window)) {
      targets.forEach(show);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          show(entry.target);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    targets.forEach((target) => {
      observer.observe(target);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
