import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AccountForm } from "@/components/account-form";
import { SimplePage } from "@/components/simple-page";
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
  const next = (
    <section>
      <h2 className="text-2xl">{t.account.nextTitle}</h2>
      <ol className="mt-3 border-t border-line">
        {t.account.next.map((step, i) => (
          <li key={step} className="flex items-baseline gap-4 border-b border-line py-4">
            <span className="font-serif text-2xl leading-none text-olive-700" aria-hidden="true">
              {i + 1}
            </span>
            <p className="leading-relaxed">{step}</p>
          </li>
        ))}
      </ol>
    </section>
  );
  return (
    <SimplePage locale={lang} t={t} title={t.account.title} aside={next}>
      <p className="text-muted">{t.account.lead}</p>
      <Suspense>
        <AccountForm
          locale={lang}
          plans={plans}
          t={{ form: t.form, account: t.account, demo: t.demo, legal: t.legal, plans: t.plans }}
        />
      </Suspense>
      <p>
        <Link className="underline" href={`/${lang}/connexion`}>
          {t.account.hasAccount}
        </Link>
      </p>
    </SimplePage>
  );
}
