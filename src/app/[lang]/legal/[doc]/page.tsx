import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { getLegalText, isLegalDoc, legalDocs } from "@/data/legal";
import { getDictionary } from "@/i18n";
import { isLocale } from "@/i18n/config";
import { alternates } from "../../../site";

type Props = PageProps<"/[lang]/legal/[doc]">;

/** Page entièrement statique : une adresse inconnue répond bien 404. */
export const ensureStatic = "navigation";

export const generateStaticParams = () => legalDocs.map((doc) => ({ doc }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, doc } = await params;
  if (!isLocale(lang) || !isLegalDoc(doc)) return {};
  return { title: getDictionary(lang).legal[doc], alternates: alternates(lang, `/legal/${doc}`) };
}

export default async function LegalPage({ params }: Props) {
  const { lang, doc } = await params;
  if (!isLocale(lang) || !isLegalDoc(doc)) notFound();
  const t = getDictionary(lang);
  return (
    <>
      <Header locale={lang} t={t} />
      <main className="wrap page" id="contenu">
        <h1>{t.legal[doc]}</h1>
        {t.legal.note && <p className="pan legal-note">{t.legal.note}</p>}
        <div className="pan legal" lang="fr">
          {getLegalText(doc)}
        </div>
        <p>
          <Link href={`/${lang}`}>← {t.legal.back}</Link>
        </p>
      </main>
      <Footer locale={lang} t={t} />
    </>
  );
}
