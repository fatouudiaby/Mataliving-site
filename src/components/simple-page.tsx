import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { Container } from "./container";
import { Footer } from "./footer";
import { Header } from "./header";

type Props = { locale: Locale; t: Dictionary; title: string; children: ReactNode };

/** Page de texte ou de formulaire : en-tête, titre, une colonne, pied de page. */
export function SimplePage({ locale, t, title, children }: Props) {
  return (
    <>
      <Header locale={locale} t={t} />
      <main id="contenu" className="min-h-[70vh] py-14 sm:py-20">
        <Container>
          <div className="max-w-2xl space-y-8">
            <h1 className="text-5xl leading-none">{title}</h1>
            {children}
          </div>
        </Container>
      </main>
      <Footer locale={locale} t={t} />
    </>
  );
}
