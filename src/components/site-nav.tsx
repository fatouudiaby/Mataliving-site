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
      const atEnd =
        scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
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
      if (!(e.target as Element).closest("header")) setOpen(false);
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
        className="-mr-3 flex h-11 items-center gap-2.5 px-3 text-sm font-semibold nav:hidden"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen(!open)}
      >
        <svg
          viewBox="0 0 18 12"
          className="w-4.5"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path
            d="M0 3h18"
            className={`origin-center transition-transform duration-200 [transform-box:fill-box] ${open ? "translate-y-[3px] rotate-45" : ""}`}
          />
          <path
            d="M0 9h18"
            className={`origin-center transition-transform duration-200 [transform-box:fill-box] ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
          />
        </svg>
        {menuLabel}
      </button>
      <nav
        id="menu"
        className={`${open ? "block" : "hidden -translate-y-2 opacity-0"} transition-[opacity,translate,display] transition-discrete duration-200 ease-out starting:-translate-y-2 starting:opacity-0 nav:translate-y-0 nav:opacity-100 nav:transition-none absolute inset-x-0 top-full max-h-[calc(100dvh-100%)] overflow-y-auto bg-olive-800 px-5 pb-8 sm:px-8 nav:static nav:col-span-2 nav:grid nav:grid-cols-subgrid nav:items-center nav:overflow-visible nav:p-0`}
        aria-label={menuLabel}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <ul className="nav:flex nav:gap-6">
          {links.map(({ id, href, label }) => (
            <li key={id}>
              <Link
                href={href}
                aria-current={id === current ? "location" : undefined}
                className="block border-b border-olive-700 py-3 font-serif text-3xl decoration-brass decoration-2 underline-offset-8 hover:underline aria-[current]:underline nav:border-0 nav:font-sans nav:text-sm nav:whitespace-nowrap"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 nav:mt-0 nav:flex-nowrap nav:justify-end nav:gap-1">
          {children}
        </div>
      </nav>
    </>
  );
}
