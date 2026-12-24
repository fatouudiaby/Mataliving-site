import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { button } from "@/components/button";
import { ContactForm } from "@/components/contact-form";
import { Container, Eyebrow, SectionHeading } from "@/components/container";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PlanPicker } from "@/components/plan-picker";
import { StructuredData } from "@/components/structured-data";
import { VisitReport } from "@/components/visit-report";
import { getPlans, serviceFamilies } from "@/data/catalog";
import { getDictionary } from "@/i18n";
import { isLocale } from "@/i18n/config";
import { alternates, contactEmail } from "../site";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? { alternates: alternates(lang) } : {};
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const plans = await getPlans();

  return (
    <>
      <StructuredData locale={lang} description={t.meta.description} />
      <Header locale={lang} t={t} />

      <main id="contenu">
        <div className="overflow-x-clip bg-olive-800 text-paper">
          <Container className="grid gap-9 pt-10 sm:pt-14 lg:min-h-150 lg:gap-12 lg:grid-cols-2 lg:pt-0">
            <div className="lg:self-center lg:py-20">
              <Eyebrow onOlive>{t.hero.eyebrow}</Eyebrow>
              <h1 className="mt-5 text-[clamp(2.9rem,5.2vw,4.5rem)] leading-[0.98]">
                <span className="block">{t.hero.title}</span>{" "}
                <em className="block text-brass">{t.hero.titleAccent}</em>
              </h1>
              <p className="mt-5 max-w-md text-lg sm:mt-7 leading-relaxed text-mist">
                {t.hero.lead}
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row">
                <Link className={button("light")} href={`/${lang}/demande-de-compte`}>
                  {t.nav.requestAccount}
                </Link>
                <a className={button("lightOutline")} href="#formules">
                  {t.hero.seePlans}
                </a>
              </div>
            </div>
            <div className="relative -mx-5 sm:-mx-8 lg:mx-0">
              {/* Sur grand écran, la photo va jusqu'au bord droit de la fenêtre. */}
              <div className="relative h-60 sm:h-96 lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[calc(50vw-1.5rem)]">
                <Image
                  className="object-cover"
                  src="/images/photo-accueil.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <div className="relative mx-5 -mt-40 -mb-20 sm:-mt-20 max-w-sm sm:mx-8 lg:absolute lg:bottom-0 lg:left-10 lg:m-0 lg:w-90 lg:translate-y-20">
                <VisitReport locale={lang} t={t.report} />
              </div>
            </div>
          </Container>
        </div>

        <section className="pt-36 pb-16 lg:pt-40">
          <Container>
            <SectionHeading eyebrow={t.overview.eyebrow} title={t.overview.title} />
            <div className="mt-5 max-w-2xl space-y-4 leading-relaxed text-muted">
              <p>{t.overview.p1}</p>
              <p>{t.overview.p2}</p>
            </div>
          </Container>
        </section>

        <section className="pb-20">
          <Container>
            <SectionHeading eyebrow={t.guarantees.eyebrow} title={t.guarantees.title} />
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {t.guarantees.items.map((item) => (
                <li key={item.title} className="rounded-sm border border-line bg-paper p-6">
                  <h3 className="text-2xl leading-tight">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <div className="relative isolate">
          <Image
            className="-z-20 object-cover"
            src="/images/photo-bandeau.jpg"
            alt=""
            fill
            sizes="100vw"
          />
          <div className="absolute inset-0 -z-10 bg-olive-900/65" />
          <Container className="py-24 sm:py-32">
            <p className="max-w-2xl font-serif text-3xl leading-tight text-paper sm:text-4xl">
              {t.banner.line1}
              <strong className="mt-1 block font-semibold">{t.banner.line2}</strong>
            </p>
          </Container>
        </div>

        <section className="py-20" id="prestations">
          <Container>
            <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} />
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {serviceFamilies.map(({ id, services }) => (
                <article
                  key={id}
                  className="flex flex-col overflow-hidden rounded-sm border border-line bg-paper"
                >
                  <div className="relative aspect-2/1 lg:aspect-5/3">
                    <Image
                      className="object-cover"
                      src={`/images/photo-${id}.jpg`}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 360px"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl leading-tight">{t.services.families[id].title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">
                      {t.services.families[id].text}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm">
                      {services.map((service) => (
                        <li key={service}>{t.services.names[service]}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-8 max-w-2xl leading-relaxed text-muted">{t.services.note}</p>
          </Container>
        </section>

        <section className="bg-olive-700 py-20 text-paper" id="fonctionnement">
          <Container>
            <SectionHeading onOlive eyebrow={t.process.eyebrow} title={t.process.title} />
            <ol className="mt-8 grid gap-4 md:grid-cols-5">
              {t.process.steps.map((step, i) => (
                <li
                  key={step}
                  className="flex items-baseline gap-4 rounded-sm border border-white/20 bg-white/8 p-5 md:block"
                >
                  <span
                    className="font-serif text-3xl leading-none text-brass-light"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <p className="leading-relaxed md:mt-3">{step}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section className="py-20" id="formules">
          <Container>
            <SectionHeading eyebrow={t.plans.eyebrow} title={t.plans.title} lead={t.plans.lead} />
            <PlanPicker locale={lang} plans={plans} t={t.plans} />
          </Container>
        </section>

        <section className="border-t border-line py-20" id="contact">
          <Container className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title} />
              <p className="mt-4 leading-relaxed text-muted">
                {t.contact.direct}{" "}
                <a
                  className="text-ink underline underline-offset-4"
                  href={`mailto:${contactEmail}`}
                >
                  {contactEmail}
                </a>
              </p>
            </div>
            <div className="lg:col-span-7">
              <ContactForm
                locale={lang}
                t={{ form: t.form, contact: t.contact, demo: t.demo, legal: t.legal }}
              />
            </div>
          </Container>
        </section>
      </main>
      <Footer locale={lang} t={t} />
    </>
  );
}
