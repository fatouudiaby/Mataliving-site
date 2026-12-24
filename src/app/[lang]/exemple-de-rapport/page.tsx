import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { button } from "@/components/button";
import { SimplePage } from "@/components/simple-page";
import { EXAMPLE_VISIT } from "@/components/visit-report";
import { getDictionary } from "@/i18n";
import { intlLocale, isLocale } from "@/i18n/config";
import { alternates } from "../../site";

type Props = PageProps<"/[lang]/exemple-de-rapport">;

/** Dans l'ordre des légendes de « report.full.captions ». */
const photos = ["photo-veiller", "photo-entretenir", "photo-valoriser", "photo-bandeau"];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { title, lead } = getDictionary(lang).report.full;
  return { title, description: lead, alternates: alternates(lang, "/exemple-de-rapport") };
}

const Part = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="border-t border-line pt-6">
    <h2 className="text-2xl leading-tight">{title}</h2>
    <div className="mt-3 leading-relaxed">{children}</div>
  </section>
);

export default async function SampleReportPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const { checks, full, example } = t.report;
  const date = new Intl.DateTimeFormat(intlLocale[lang], {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(EXAMPLE_VISIT);
  const facts = [full.property, { label: full.date, value: date }, full.time, full.service];

  const next = (
    <section className="lg:sticky lg:top-28">
      <h2 className="text-2xl">{full.nextTitle}</h2>
      <p className="mt-3 leading-relaxed text-muted">{full.next}</p>
      <Link className={button("primary", "mt-5")} href={`/${lang}/demande-de-compte`}>
        {t.nav.requestAccount}
      </Link>
    </section>
  );

  return (
    <SimplePage locale={lang} t={t} title={full.title} aside={next}>
      <p className="leading-relaxed text-muted">{full.lead}</p>
      <article className="space-y-8 border border-line bg-paper p-6 sm:p-10">
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <p className="font-serif text-3xl leading-none">{t.report.title}</p>
            <p className="text-sm text-muted">{example}</p>
          </div>
          <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Part title={full.summaryTitle}>
          <p>{full.summary}</p>
        </Part>
        <Part title={full.checksTitle}>
          <ul>
            {checks.map(({ label, result }, i) => (
              <li key={label} className="border-b border-line py-3 last:border-0 last:pb-0">
                <p className="flex justify-between gap-4 font-semibold">
                  <span>{label}</span>
                  <span className="text-right text-olive-700">{result}</span>
                </p>
                <p className="mt-1 text-muted">{full.details[i]}</p>
              </li>
            ))}
          </ul>
        </Part>
        <Part title={full.followTitle}>
          <p>{full.follow}</p>
        </Part>
        <Part title={full.keysTitle}>
          <p>{full.keysText}</p>
        </Part>
        <Part title={full.photosTitle}>
          <ul className="grid gap-4 sm:grid-cols-2">
            {photos.map((photo, i) => (
              <li key={photo}>
                <figure>
                  <div className="relative aspect-3/2">
                    <Image
                      className="object-cover"
                      src={`/images/${photo}.jpg`}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, 270px"
                    />
                  </div>
                  <figcaption className="mt-2 text-sm text-muted">{full.captions[i]}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Part>
      </article>
    </SimplePage>
  );
}
