import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SimplePage } from "@/components/simple-page";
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
    <SimplePage locale={lang} t={t} title={t.login.title}>
      <p>{t.login.soon}</p>
      <p>
        <Link className="underline" href={`/${lang}/demande-de-compte`}>
          {t.login.noAccount}
        </Link>
      </p>
    </SimplePage>
  );
}
