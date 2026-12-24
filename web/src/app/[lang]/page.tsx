import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PlanPicker } from "@/components/plan-picker";
import { ScrollEffects } from "@/components/scroll-effects";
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
  const sections = [
    { id: "presentation", label: t.nav.overview },
    { id: "garanties", label: t.nav.guarantees },
    { id: "prestations", label: t.nav.services },
    { id: "fonctionnement", label: t.nav.process },
    { id: "formules", label: t.nav.plans },
    { id: "contact", label: t.nav.contact },
  ];

  return (
    <>
      <ScrollEffects label={t.nav.sections} sections={sections} />
      <Header locale={lang} t={t}>
        {sections.map((s) => (
          <a key={s.id} className="h" href={`#${s.id}`}>
            {s.label}
          </a>
        ))}
      </Header>

      <main id="contenu">
        <div className="wrap">
          <div className="hero">
            <div>
              <span className="eb">{t.hero.eyebrow}</span>
              <h1>
                {t.hero.title} <i>{t.hero.titleAccent}</i>
              </h1>
              <p className="muted">{t.hero.lead}</p>
              <div className="row">
                <Link className="btn" href={`/${lang}/demande-de-compte`}>
                  {t.hero.start}
                </Link>
                <a className="btn l" href="#formules">
                  {t.hero.seePlans}
                </a>
              </div>
              <div className="hint" aria-hidden="true">
                <i />
                {t.hero.scroll}
              </div>
            </div>
            <div className="vis">
              <Image
                className="cover"
                src="/images/photo-accueil.jpg"
                alt=""
                fill
                sizes="(max-width: 800px) 100vw, 530px"
                loading="eager"
                fetchPriority="high"
              />
              <Image
                className="logo"
                src="/images/logo-clair.png"
                alt="Mata Living"
                width={560}
                height={417}
                loading="eager"
              />
            </div>
          </div>

          <section className="sec" id="presentation">
            <span className="eb">{t.overview.eyebrow}</span>
            <h2>{t.overview.title}</h2>
            <p className="muted narrow">{t.overview.p1}</p>
            <p className="muted narrow">{t.overview.p2}</p>
          </section>

          <section className="sec" id="garanties">
            <span className="eb">{t.guarantees.eyebrow}</span>
            <h2>{t.guarantees.title}</h2>
            <div className="cards fam2">
              {t.guarantees.items.map((item) => (
                <div className="card promise" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="shot">
            <div className="wrap">
              <p>
                {t.banner.line1}
                <br />
                <b>{t.banner.line2}</b>
              </p>
            </div>
          </div>

          <section className="sec" id="prestations">
            <span className="eb">{t.services.eyebrow}</span>
            <h2>{t.services.title}</h2>
            <div className="cards fam2">
              {serviceFamilies.map(({ id, services }) => (
                <div className="card fam" key={id}>
                  <div className="ph">
                    <Image
                      src={`/images/photo-${id}.jpg`}
                      alt=""
                      fill
                      sizes="(max-width: 860px) 100vw, 550px"
                    />
                  </div>
                  <div className="bd">
                    <h3>{t.services.families[id].title}</h3>
                    <p>{t.services.families[id].text}</p>
                    <p className="fam-l">{services.map((s) => t.services.names[s]).join(" · ")}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="muted note">{t.services.note}</p>
          </section>
        </div>

        <section className="band pin" id="fonctionnement">
          <div className="pinin">
            <div className="wrap">
              <span className="eb">{t.process.eyebrow}</span>
              <h2>{t.process.title}</h2>
              <div className="track">
                <i />
              </div>
              <ol className="cards flow">
                {t.process.steps.map((step, i) => (
                  <li className="card" key={step}>
                    <b className="no" aria-hidden="true">
                      {i + 1}
                    </b>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <div className="wrap">
          <section className="sec" id="formules">
            <span className="eb">{t.plans.eyebrow}</span>
            <h2>{t.plans.title}</h2>
            <p className="muted narrow">{t.plans.lead}</p>
            <PlanPicker locale={lang} plans={plans} t={t.plans} />
          </section>

          <section className="sec" id="contact">
            <span className="eb">{t.contact.eyebrow}</span>
            <h2>{t.contact.title}</h2>
            <ContactForm
              locale={lang}
              t={{ form: t.form, contact: t.contact, demo: t.demo, legal: t.legal }}
            />
          </section>
        </div>
      </main>
      <Footer locale={lang} t={t} />
    </>
  );
}
