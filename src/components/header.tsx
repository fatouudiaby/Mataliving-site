import Link from "next/link";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { button } from "./button";
import { Container } from "./container";
import { LanguageSwitch } from "./language-switch";
import { SiteNav } from "./site-nav";

/**
 * En-tête identique sur toutes les pages. Il prolonge le vert de l'accueil et n'encadre
 * qu'une action : le reste est du texte, pour ne pas concurrencer le bouton de la page.
 */
export function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  const links = [
    { id: "prestations", label: t.nav.services },
    { id: "fonctionnement", label: t.nav.process },
    { id: "formules", label: t.nav.plans },
    { id: "contact", label: t.nav.contact },
  ].map((link) => ({ ...link, href: `/${locale}#${link.id}` }));

  return (
    <header className="sticky top-0 z-20 bg-olive-800 text-paper">
      <a
        className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-paper focus:p-3 focus:text-ink"
        href="#contenu"
      >
        {t.nav.skip}
      </a>
      <Container className="flex h-18 items-center justify-between">
        <Link
          className="shrink-0 py-2 pr-2 font-script text-[2rem] leading-none whitespace-nowrap"
          href={`/${locale}`}
        >
          Mata Living
        </Link>
        <SiteNav menuLabel={t.nav.menu} links={links}>
          <LanguageSwitch locale={locale} label={t.nav.language} />
          <Link
            className="flex min-h-11 items-center px-2 text-sm whitespace-nowrap underline-offset-8 hover:underline"
            href={`/${locale}/connexion`}
          >
            {t.nav.login}
          </Link>
          <Link
            className={button("lightOutline", "w-full nav:w-auto")}
            href={`/${locale}/demande-de-compte`}
          >
            {t.nav.requestAccount}
          </Link>
        </SiteNav>
      </Container>
    </header>
  );
}
