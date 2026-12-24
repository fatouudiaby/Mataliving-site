import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { button } from "@/components/button";
import { ContactForm } from "@/components/contact-form";
import { Container, Eyebrow, rows, SectionHeading, Split } from "@/components/container";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Intro } from "@/components/intro";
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
      <Intro />
      <Header locale={lang} t={t} />

      <main id="contenu">
        <div className="flow-root bg-olive-800 text-paper">
          <Container className="pt-10 sm:pt-16">
            <Eyebrow onOlive>{t.hero.eyebrow}</Eyebrow>
            <h1 className="mt-5 text-[clamp(2.5rem,12.3vw,3rem)] sm:text-[clamp(3rem,10.2vw,8.25rem)] leading-[0.9] tracking-[-0.02em]">
              <span className="block">{t.hero.title}</span>{" "}
              <em className="block text-brass">{t.hero.titleAccent}</em>
            </h1>
            <div className="mt-7 grid gap-7 lg:mt-10 lg:grid-cols-2 lg:items-end">
              <p className="max-w-md text-lg leading-relaxed text-mist">{t.hero.lead}</p>
              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <Link
                  id="demander-un-compte"
                  className={button("light")}
                  href={`/${lang}/demande-de-compte`}
                >
                  {t.nav.requestAccount}
                </Link>
                <a className={button("lightOutline")} href="#formules">
                  {t.hero.seePlans}
                </a>
              </div>
            </div>
            <div className="relative mt-9 -mb-24 lg:mt-12">
              <div className="relative h-72 overflow-hidden rounded-3xl sm:h-112 lg:h-144">
                <Image
                  className="object-cover"
                  src="/images/photo-accueil.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 1152px) 100vw, 1088px"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <div className="relative mx-3 -mt-44 max-w-sm sm:absolute sm:right-8 sm:bottom-8 sm:m-0 sm:w-90">
                <VisitReport locale={lang} t={t.report} />
              </div>
            </div>
          </Container>
        </div>

        <section className="pt-44 pb-20 sm:pt-52 sm:pb-28">
          <Container>
            <Split aside={<SectionHeading eyebrow={t.overview.eyebrow} title={t.overview.title} />}>
              <div className="space-y-5 text-xl leading-relaxed lg:pt-8">
                <p>{t.overview.p1}</p>
                <p className="text-muted">{t.overview.p2}</p>
              </div>
            </Split>
          </Container>
        </section>

        <section className="bg-mist py-20 sm:py-28">
          <Container>
            <Split
              aside={<SectionHeading eyebrow={t.guarantees.eyebrow} title={t.guarantees.title} />}
            >
              <ul className={rows()}>
                {t.guarantees.items.map((item) => (
                  <li key={item.title} className="py-7">
                    <h3 className="text-3xl leading-tight">{item.title}</h3>
                    <p className="mt-2 text-muted">{item.text}</p>
                  </li>
                ))}
              </ul>
            </Split>
          </Container>
        </section>

        <div className="relative isolate flex min-h-120 items-end sm:min-h-150">
          <Image
            className="-z-20 object-cover"
            src="/images/photo-bandeau.jpg"
            alt=""
            fill
            sizes="100vw"
          />
          <div className="absolute inset-0 -z-10 bg-olive-900/60" />
          <Container className="py-14 sm:py-20">
            <p className="text-lg text-mist">{t.banner.line1}</p>
            <p className="mt-3 max-w-4xl font-serif text-5xl leading-[0.98] tracking-[-0.01em] text-balance text-paper sm:text-7xl">
              {t.banner.line2}
            </p>
          </Container>
        </div>

        <section className="py-20 sm:py-28" id="prestations">
          <Container className="space-y-16 sm:space-y-24">
            <Split aside={<SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} />}>
              <p className="text-xl leading-relaxed lg:pt-8">{t.services.note}</p>
            </Split>
            {/* Sur grand écran, la photo passe d'un côté à l'autre ; sur mobile, elle reste au-dessus. */}
            {serviceFamilies.map(({ id, services }, i) => (
              <article key={id} className="grid items-center gap-x-16 gap-y-7 lg:grid-cols-2">
                <div
                  className={`relative aspect-3/2 overflow-hidden rounded-3xl lg:aspect-5/4 ${i % 2 ? "lg:order-last" : ""}`}
                >
                  <Image
                    className="object-cover"
                    src={`/images/photo-${id}.jpg`}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 512px"
                  />
                </div>
                <div>
                  <h3 className="text-4xl leading-tight">{t.services.families[id].title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted">
                    {t.services.families[id].text}
                  </p>
                  <ul className={`mt-8 ${rows()}`}>
                    {services.map((service) => (
                      <li key={service} className="py-3.5">
                        {t.services.names[service]}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </Container>
        </section>

        <section className="bg-olive-700 py-20 text-paper sm:py-28" id="fonctionnement">
          <Container>
            <Split
              aside={<SectionHeading onOlive eyebrow={t.process.eyebrow} title={t.process.title} />}
            >
              <ol className={rows(true)}>
                {t.process.steps.map((step, i) => (
                  <li key={step} className="flex items-center gap-6 py-6">
                    <span
                      className="w-8 shrink-0 font-serif text-5xl leading-none text-brass-light lining-nums"
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </Split>
          </Container>
        </section>

        <section className="py-20 sm:py-28" id="formules">
          <Container>
            <PlanPicker locale={lang} plans={plans} t={t.plans} />
          </Container>
        </section>

        <section className="bg-mist py-20 sm:py-28" id="contact">
          <Container>
            <Split
              aside={
                <>
                  <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title} />
                  <p className="mt-5 text-lg leading-relaxed text-muted">
                    {t.contact.direct}{" "}
                    <a
                      className="text-ink underline underline-offset-4"
                      href={`mailto:${contactEmail}`}
                    >
                      {contactEmail}
                    </a>
                  </p>
                </>
              }
            >
              <ContactForm
                locale={lang}
                t={{ form: t.form, contact: t.contact, demo: t.demo, legal: t.legal }}
              />
            </Split>
          </Container>
        </section>
      </main>
      <Footer locale={lang} t={t} />
    </>
  );
}
