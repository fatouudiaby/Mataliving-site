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
                <Link className={button("light")} href={`/${lang}/demande-de-compte`}>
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

        <section className="pt-44 pb-24 sm:pt-52 sm:pb-32">
          <Container className="grid gap-x-12 gap-y-7 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading eyebrow={t.overview.eyebrow} title={t.overview.title} />
            </div>
            <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-muted lg:col-span-5 lg:self-end">
              <p>{t.overview.p1}</p>
              <p>{t.overview.p2}</p>
            </div>
          </Container>
        </section>

        <section className="bg-mist py-24 sm:py-32">
          <Container className="grid gap-x-12 gap-y-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="lg:sticky lg:top-32">
                <SectionHeading eyebrow={t.guarantees.eyebrow} title={t.guarantees.title} />
              </div>
            </div>
            <ul className="space-y-12 sm:space-y-16 lg:col-span-6">
              {t.guarantees.items.map((item) => (
                <li key={item.title}>
                  <h3 className="text-3xl leading-tight sm:text-4xl">{item.title}</h3>
                  <p className="mt-3 max-w-lg text-lg leading-relaxed text-muted">{item.text}</p>
                </li>
              ))}
            </ul>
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

        <section className="py-24 sm:py-32" id="prestations">
          <Container>
            <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} />
            <div className="mt-14 space-y-20 sm:mt-20 sm:space-y-28">
              {serviceFamilies.map(({ id, services }) => (
                <article
                  key={id}
                  className="group grid items-center gap-x-16 gap-y-8 lg:grid-cols-2"
                >
                  <div className="relative aspect-3/2 overflow-hidden rounded-3xl lg:group-even:order-last">
                    <Image
                      className="object-cover"
                      src={`/images/photo-${id}.jpg`}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 512px"
                    />
                  </div>
                  <div>
                    <h3 className="text-4xl leading-none sm:text-5xl">
                      {t.services.families[id].title}
                    </h3>
                    <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">
                      {t.services.families[id].text}
                    </p>
                    <ul className="mt-7 divide-y divide-sage border-y border-sage text-lg">
                      {services.map((service) => (
                        <li key={service} className="py-3">
                          {t.services.names[service]}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-20 max-w-2xl leading-relaxed text-muted">{t.services.note}</p>
          </Container>
        </section>

        <section className="bg-olive-700 py-24 text-paper sm:py-32" id="fonctionnement">
          <Container>
            <SectionHeading onOlive eyebrow={t.process.eyebrow} title={t.process.title} />
            {/* Le filet relie les étapes : vertical sur mobile, horizontal ensuite. */}
            <ol className="mt-14 grid sm:mt-20 lg:grid-cols-5">
              {t.process.steps.map((step, i) => (
                <li
                  key={step}
                  className="relative border-l border-sage/50 pb-10 pl-8 last:border-transparent last:pb-0 lg:border-t lg:border-l-0 lg:pt-8 lg:pr-7 lg:pb-0 lg:pl-0 lg:last:border-sage/50"
                >
                  <span
                    className="absolute top-1.5 -left-1.5 size-3 rounded-full bg-brass-light lg:-top-1.5 lg:left-0"
                    aria-hidden="true"
                  />
                  <span
                    className="block font-serif text-5xl leading-none text-brass-light lg:text-7xl"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <p className="mt-3 max-w-md text-lg leading-relaxed lg:mt-5 lg:text-base">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section className="py-24 sm:py-32" id="formules">
          <Container>
            <SectionHeading eyebrow={t.plans.eyebrow} title={t.plans.title} lead={t.plans.lead} />
            <PlanPicker locale={lang} plans={plans} t={t.plans} />
          </Container>
        </section>

        <section className="bg-mist py-24 sm:py-32" id="contact">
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
