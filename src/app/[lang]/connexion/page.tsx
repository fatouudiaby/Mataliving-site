import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { button } from "@/components/button";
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
      <div>
        <p>{t.login.includes}</p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-brass">
          {t.login.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link className={button()} href={`/${lang}/demande-de-compte`}>
          {t.nav.requestAccount}
        </Link>
        <Link className={button("outline")} href={`/${lang}#contact`}>
          {t.login.contact}
        </Link>
      </div>
    </SimplePage>
  );
}
