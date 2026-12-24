"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { button } from "./button";

/** Identifiant du bouton d'accueil, posé dans app/[lang]/page.tsx. */
const heroActionId = "demander-un-compte";

/**
 * « Demander un compte » dans l'en-tête. Sur grand écran, il s'efface tant que le même bouton
 * est visible sur l'accueil ; sa place reste réservée, entre les onglets et
 * la langue, pour que le menu ne bouge pas et que « Connexion » reste au bord droit.
 */
export function HeaderAction({ locale, label }: { locale: Locale; label: string }) {
  const href = `/${locale}/demande-de-compte`;
  const pathname = usePathname();
  const [heroVisible, setHeroVisible] = useState(pathname === `/${locale}`);

  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Next garde la page précédente cachée dans le document : on cherche dans celle-ci seulement.
    const page = root.current?.closest("header")?.nextElementSibling;
    const hero = page?.querySelector(`#${heroActionId}`);
    if (!hero) return;
    // 72 px : hauteur de l'en-tête, qui recouvre le haut de la page.
    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting), {
      rootMargin: "-72px 0px 0px",
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const state =
    pathname === href
      ? "hidden nav:block nav:invisible"
      : heroVisible
        ? "nav:invisible nav:opacity-0"
        : "";
  return (
    <div
      ref={root}
      className={`w-full transition-[opacity,visibility] duration-200 nav:-order-1 nav:mr-3 nav:w-auto ${state}`}
    >
      <Link className={button("lightOutline", "w-full nav:min-h-11 nav:px-5")} href={href}>
        {label}
      </Link>
    </div>
  );
}
