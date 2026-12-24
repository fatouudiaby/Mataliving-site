import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AccountForm } from "@/components/account-form";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { getPlans } from "@/data/catalog";
import { getDictionary } from "@/i18n";
import { isLocale } from "@/i18n/config";
import { alternates } from "../../site";

type Props = PageProps<"/[lang]/demande-de-compte">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: getDictionary(lang).account.title,
    alternates: alternates(lang, "/demande-de-compte"),
  };
}

export default async function AccountRequestPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const plans = await getPlans();
  return (
    <>
      <Header locale={lang} t={t} />
      <main className="wrap page" id="contenu">
        <h1>{t.account.title}</h1>
        <p className="muted narrow">{t.account.lead}</p>
        <Suspense>
          <AccountForm
            locale={lang}
            plans={plans}
            t={{ form: t.form, account: t.account, demo: t.demo, legal: t.legal, plans: t.plans }}
          />
        </Suspense>
        <p>
          <Link href={`/${lang}/connexion`}>{t.account.hasAccount}</Link>
        </p>
      </main>
      <Footer locale={lang} t={t} />
    </>
  );
}
