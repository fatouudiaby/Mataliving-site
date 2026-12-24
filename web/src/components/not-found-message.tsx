import Link from "next/link";
import { getDictionary } from "@/i18n";
import { locales } from "@/i18n/config";

/** La langue du visiteur n'est pas connue ici : le message est donné dans les trois. */
export function NotFoundMessage() {
  return (
    <main className="wrap page" id="contenu">
      {locales.map((locale) => {
        const t = getDictionary(locale);
        return (
          <section key={locale} lang={locale}>
            <h1>{t.notFound.title}</h1>
            <p className="muted">
              {t.notFound.text} <Link href={`/${locale}`}>{t.legal.back}</Link>
            </p>
          </section>
        );
      })}
    </main>
  );
}
