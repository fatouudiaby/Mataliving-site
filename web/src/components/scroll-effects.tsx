"use client";

import { useEffect, useRef, useState } from "react";

type Props = { label: string; sections: { id: string; label: string }[] };

/**
 * Effets liés au défilement : barre de progression, en-tête resserré, apparition
 * des blocs, étapes du « Fonctionnement » et repères de sections. Sans JavaScript,
 * ou si le visiteur a demandé moins d'animations, la page reste entièrement lisible.
 */
export function ScrollEffects({ label, sections }: Props) {
  const bar = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(-1);

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const header = document.querySelector(".top");
    const pin = document.querySelector<HTMLElement>(".pin");
    const fill = document.querySelector<HTMLElement>(".track i");
    const steps = [...document.querySelectorAll(".flow .card")];
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.width = `${max > 0 ? Math.min(100, (scrollY / max) * 100) : 0}%`;
      header?.classList.toggle("cond", scrollY > 60);
      if (pin && !calm) {
        const box = pin.getBoundingClientRect();
        const span = box.height - innerHeight;
        const pinned = span > 8;
        const progress = pinned ? Math.min(1, Math.max(0, -box.top / span)) : 1;
        const active = Math.min(steps.length - 1, Math.floor(progress * steps.length));
        if (fill) fill.style.width = `${pinned ? ((active + 1) / steps.length) * 100 : 100}%`;
        steps.forEach((step, i) => step.classList.toggle("on", !pinned || i <= active));
      }
      const middle = innerHeight * 0.42;
      setCurrent(
        sections.findLastIndex(({ id }) => {
          const el = document.getElementById(id);
          return el !== null && el.getBoundingClientRect().top <= middle;
        }),
      );
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    onScroll();

    let observer: IntersectionObserver | undefined;
    if (!calm) {
      const blocks = document.querySelectorAll(".sec > *:not(.cards), .sec .cards > .card, .foot");
      observer = new IntersectionObserver(
        (entries) => {
          for (const { isIntersecting, target } of entries) {
            if (!isIntersecting) continue;
            target.classList.add("in");
            observer?.unobserve(target);
          }
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
      );
      for (const block of blocks) {
        block.classList.add("rv");
        observer.observe(block);
      }
    }
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [sections]);

  return (
    <>
      <div className="prog" ref={bar} />
      <nav className="thread on" aria-label={label}>
        {sections.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={i === current ? "act" : i < current ? "done" : undefined}
            aria-current={i === current ? "location" : undefined}
          >
            <span>{s.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
