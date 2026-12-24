import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { LanguageSwitch } from "./language-switch";
import { SiteNav } from "./site-nav";

/** En-tête identique sur toutes les pages. */
export function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  const links = [
    { id: "prestations", label: t.nav.services },
    { id: "fonctionnement", label: t.nav.process },
    { id: "formules", label: t.nav.plans },
    { id: "contact", label: t.nav.contact },
  ].map((link) => ({ ...link, href: `/${locale}#${link.id}` }));

  return (
    <header className="top">
      <a className="skip" href="#contenu">
        {t.nav.skip}
      </a>
      <div className="wrap top-in">
        <Link className="brand" href={`/${locale}`}>
          <Image className="mk" src="/images/monogramme.png" alt="" width={150} height={109} />
          <span className="tx">
            Mata Living<small>{t.brand.tagline}</small>
          </span>
        </Link>
        <SiteNav menuLabel={t.nav.menu} links={links}>
          <LanguageSwitch locale={locale} label={t.nav.language} />
          <Link className="btn l" href={`/${locale}/connexion`}>
            {t.nav.login}
          </Link>
          <Link className="btn" href={`/${locale}/demande-de-compte`}>
            {t.nav.requestAccount}
          </Link>
        </SiteNav>
      </div>
    </header>
  );
}
