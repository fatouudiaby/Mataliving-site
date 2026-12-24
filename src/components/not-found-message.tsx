import Link from "next/link";
import { getDictionary } from "@/i18n";
import { locales } from "@/i18n/config";
import { Container } from "./container";

/** La langue du visiteur n'est pas connue ici : le message est donné dans les trois. */
export function NotFoundMessage() {
  return (
    <main id="contenu" className="py-20">
      <Container className="space-y-12">
        {locales.map((locale) => {
          const t = getDictionary(locale);
          return (
            <section key={locale} lang={locale}>
              <h1 className="text-4xl">{t.notFound.title}</h1>
              <p className="mt-2 text-muted">{t.notFound.text}</p>
              <Link className="mt-1 inline-block py-2 underline" href={`/${locale}`}>
                {t.legal.back}
              </Link>
            </section>
          );
        })}
      </Container>
    </main>
  );
}
