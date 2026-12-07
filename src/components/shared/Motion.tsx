"use client";

import { useEffect } from "react";

export function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const reveal = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((node) => {
        if (reduced) {
          node.classList.add("is-in");
          return;
        }
        const rect = node.getBoundingClientRect();
        const shown = rect.bottom > 32 && rect.top < window.innerHeight - 16 && rect.height > 0;
        if (shown) node.classList.add("is-in");
      });
    };

    reveal();
    const frame = requestAnimationFrame(reveal);
    const later = window.setTimeout(reveal, 250);
    window.addEventListener("scroll", reveal, { passive: true });
    window.addEventListener("resize", reveal);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(later);
      window.removeEventListener("scroll", reveal);
      window.removeEventListener("resize", reveal);
    };
  }, []);

  return null;
}
