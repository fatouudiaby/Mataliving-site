import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { button } from "@/components/button";
import { ContactForm } from "@/components/contact-form";
import { Container, SectionTitle } from "@/components/container";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PlanPicker } from "@/components/plan-picker";
import { VisitReport } from "@/components/visit-report";
import { getPlans, serviceFamilies } from "@/data/catalog";
import { getDictionary } from "@/i18n";
import { isLocale } from "@/i18n/config";
import { alternates } from "../site";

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
      <Header locale={lang} t={t} />

      <main id="contenu">
        <div className="overflow-x-clip bg-olive-800 text-paper">
          <Container className="grid gap-12 pt-14 lg:min-h-150 lg:grid-cols-2 lg:pt-0">
            <div className="lg:self-center lg:py-20">
              <h1 className="text-[clamp(2.9rem,5.2vw,4.5rem)] leading-[0.98]">
                <span className="block">{t.hero.title}</span>{" "}
                <span className="block">{t.hero.titleEnd}</span>
              </h1>
              <p className="mt-7 max-w-md text-lg text-mist">{t.hero.lead}</p>
              <div className="mt-9 flex flex-wrap gap-3">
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
              <div className="relative h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[calc(50vw-1.5rem)]">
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
              <div className="relative mx-5 -mt-20 -mb-20 max-w-sm sm:mx-8 lg:absolute lg:bottom-0 lg:left-10 lg:m-0 lg:w-90 lg:translate-y-20">
                <VisitReport locale={lang} t={t.report} />
              </div>
            </div>
          </Container>
        </div>

        <section className="pt-36 pb-20 lg:pt-44">
          <Container className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionTitle>{t.overview.title}</SectionTitle>
            </div>
            <div className="space-y-4 text-muted lg:col-span-5">
              <p className="text-lg text-ink">{t.overview.p1}</p>
              <p>{t.overview.p2}</p>
            </div>
          </Container>
        </section>

        <section className="pb-24">
          <Container>
            <SectionTitle>{t.guarantees.title}</SectionTitle>
            <dl className="mt-8">
              {t.guarantees.items.map((item) => (
                <div
                  key={item.title}
                  className="grid gap-x-12 gap-y-1.5 border-t border-line py-6 lg:grid-cols-12"
                >
                  <dt className="font-serif text-2xl leading-tight lg:col-span-4">{item.title}</dt>
                  <dd className="max-w-prose text-muted lg:col-span-8">{item.text}</dd>
                </div>
              ))}
            </dl>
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
              {t.banner.line1} {t.banner.line2}
            </p>
          </Container>
        </div>

        <section className="py-24" id="prestations">
          <Container>
            <SectionTitle>{t.services.title}</SectionTitle>
            <div className="mt-12 space-y-14">
              {serviceFamilies.map(({ id, services }) => (
                <article key={id} className="grid gap-x-10 gap-y-5 md:grid-cols-2 lg:grid-cols-12">
                  <div className="relative aspect-5/3 md:row-span-2 lg:col-span-5 lg:row-span-1">
                    <Image
                      className="object-cover"
                      src={`/images/photo-${id}.jpg`}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 480px"
                    />
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="text-3xl leading-tight">{t.services.families[id].title}</h3>
                    <p className="mt-3 text-muted">{t.services.families[id].text}</p>
                  </div>
                  <ul className="space-y-2 text-sm lg:col-span-3 lg:pt-2">
                    {services.map((service) => (
                      <li key={service}>{t.services.names[service]}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="mt-14 max-w-prose text-muted">{t.services.note}</p>
          </Container>
        </section>

        <section className="bg-olive-700 py-20 text-paper" id="fonctionnement">
          <Container>
            <SectionTitle>{t.process.title}</SectionTitle>
            <ol className="mt-12 grid gap-8 md:grid-cols-5 md:gap-6">
              {t.process.steps.map((step, i) => (
                <li key={step} className="flex gap-5 border-t border-sage pt-4 md:block">
                  <span className="font-serif text-4xl leading-none text-sage" aria-hidden="true">
                    {i + 1}
                  </span>
                  <p className="md:mt-4">{step}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section className="py-24" id="formules">
          <Container>
            <SectionTitle>{t.plans.title}</SectionTitle>
            <p className="mt-4 text-lg text-muted">{t.plans.lead}</p>
            <PlanPicker locale={lang} plans={plans} t={t.plans} />
          </Container>
        </section>

        <section className="bg-mist py-24" id="contact">
          <Container className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionTitle>{t.contact.title}</SectionTitle>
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
