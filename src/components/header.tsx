import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { LanguageSwitch } from "./language-switch";

type Props = { locale: Locale; t: Dictionary; children?: ReactNode };

/** En-tête commun ; « children » reçoit les liens propres à chaque page. */
export function Header({ locale, t, children }: Props) {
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
        <nav className="nav">
          {children}
          <LanguageSwitch locale={locale} label={t.nav.language} />
          <Link className="btn s l" href={`/${locale}/connexion`}>
            {t.nav.login}
          </Link>
          <Link className="btn s cta" href={`/${locale}/demande-de-compte`}>
            {t.nav.requestAccount}
          </Link>
        </nav>
      </div>
    </header>
  );
}
