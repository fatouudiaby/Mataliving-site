import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { getDictionary } from "@/i18n";
import { isLocale } from "@/i18n/config";

type Props = PageProps<"/[lang]/connexion">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: getDictionary(lang).login.title, robots: { index: false } };
}

/** Page d'attente : la connexion arrive avec l'espace client. */
export default async function LoginPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <>
      <Header locale={lang} t={t} />
      <main className="wrap page" id="contenu">
        <h1>{t.login.title}</h1>
        <p className="pan form">{t.login.soon}</p>
        <p>
          <Link href={`/${lang}/demande-de-compte`}>{t.login.noAccount}</Link>
        </p>
      </main>
      <Footer locale={lang} t={t} />
    </>
  );
}
