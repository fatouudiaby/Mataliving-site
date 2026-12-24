"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  menuLabel: string;
  links: { id: string; href: string; label: string }[];
  /** Langue et boutons de compte. */
  children: ReactNode;
};

/** Liens de sections : en ligne sur grand écran, dans un menu dépliant sinon. */
export function SiteNav({ menuLabel, links, children }: Props) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string>();
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      document.querySelector(".top")?.classList.toggle("cond", scrollY > 60);
      const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
      const line = innerHeight * 0.42;
      const seen = links.filter(({ id }) => {
        const section = document.getElementById(id);
        return section && (atEnd || section.getBoundingClientRect().top <= line);
      });
      setCurrent(seen.at(-1)?.id);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    schedule();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [links]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!(e.target as Element).closest(".top")) setOpen(false);
    };
    addEventListener("keydown", onKey);
    addEventListener("pointerdown", onPointer);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <>
      <button
        ref={button}
        type="button"
        className="burger"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen(!open)}
      >
        <i aria-hidden="true" />
        {menuLabel}
      </button>
      <nav
        id="menu"
        className={open ? "nav open" : "nav"}
        aria-label={menuLabel}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <ul>
          {links.map(({ id, href, label }) => (
            <li key={id}>
              <Link href={href} aria-current={id === current ? "location" : undefined}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="nav-tools">{children}</div>
      </nav>
    </>
  );
}
