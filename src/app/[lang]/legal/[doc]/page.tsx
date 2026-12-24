import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SimplePage } from "@/components/simple-page";
import { getLegalSections, isLegalDoc, legalDocs } from "@/data/legal";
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
  const sections = getLegalSections(doc);
  const contents = (
    <nav className="sticky top-28 hidden lg:block" aria-labelledby="sommaire">
      <h2 className="text-2xl" id="sommaire">
        {t.legal.contents}
      </h2>
      <ul className="mt-3 border-t border-line pt-2 text-sm" lang="fr">
        {sections.map(({ id, title }) => (
          <li key={id}>
            <a className="block py-1.5 underline-offset-4 hover:underline" href={`#${id}`}>
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
  return (
    <SimplePage locale={lang} t={t} title={t.legal[doc]} aside={contents}>
      {t.legal.note && <p className="bg-mist p-5 text-sm">{t.legal.note}</p>}
      <div className="space-y-10 leading-relaxed" lang="fr">
        {sections.map(({ id, title, blocks }) => (
          <section key={id} id={id} className="space-y-3">
            <h2 className="text-2xl leading-tight">{title}</h2>
            {blocks.map((block, i) =>
              block.type === "text" ? (
                <p key={i}>{block.text}</p>
              ) : (
                <ul key={i} className="list-disc space-y-1.5 pl-5 marker:text-brass">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ),
            )}
          </section>
        ))}
      </div>
      <p>
        <Link className="underline" href={`/${lang}`}>
          {t.legal.back}
        </Link>
      </p>
    </SimplePage>
  );
}
