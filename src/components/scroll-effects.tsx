"use client";

import { useEffect } from "react";

/**
 * Apparition discrète des blocs au défilement. Sans JavaScript, ou si le visiteur
 * a demandé moins d'animations, tout est visible d'emblée.
 */
export function ScrollEffects() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.classList.add("in");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    for (const block of document.querySelectorAll(".sec > *:not(.cards), .sec .cards > .card")) {
      block.classList.add("rv");
      observer.observe(block);
    }
    return () => observer.disconnect();
  }, []);
  return null;
}
