import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { Container } from "./container";
import { Footer } from "./footer";
import { Header } from "./header";

type Props = {
  locale: Locale;
  t: Dictionary;
  title: string;
  /** Complément à droite sur grand écran, après le contenu sur mobile. */
  aside?: ReactNode;
  children: ReactNode;
};

/** Page de texte ou de formulaire : en-tête, titre, contenu, pied de page toujours en bas de l'écran. */
export function SimplePage({ locale, t, title, aside, children }: Props) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header locale={locale} t={t} />
      <main id="contenu" className="grow py-14 sm:py-20">
        <Container className="grid gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <h1 className="text-4xl leading-none sm:text-5xl">{title}</h1>
            {children}
          </div>
          {aside && <div className="lg:col-span-4 lg:col-start-9">{aside}</div>}
        </Container>
      </main>
      <Footer locale={locale} t={t} />
    </div>
  );
}
