"use client";

import Link from "next/link";
import { useState } from "react";
import { recommendedMax, type Plan } from "@/data/catalog";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { euros, plural } from "@/i18n/format";
import { button } from "./button";
import { rows, SectionHeading, Split } from "./container";

const MOST = 12;

type Props = { locale: Locale; plans: Plan[]; t: Dictionary["plans"] };

export function PlanPicker({ locale, plans, t }: Props) {
  const [homes, setHomes] = useState(1);
  const best = recommendedMax(plans, homes);
  const count = plural(locale, homes, t.homes);
  const label = homes >= MOST ? t.orMore.replace("{homes}", count) : count;

  return (
    <Split
      aside={
        <>
          <SectionHeading eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
          <label htmlFor="homes" className="mt-10 block text-lg text-muted">
            {t.howMany}
          </label>
          <output
            htmlFor="homes"
            className="mt-1 block font-serif text-5xl leading-none lining-nums"
          >
            {label}
          </output>
          <input
            id="homes"
            className="mt-3 slider"
            type="range"
            min={1}
            max={MOST}
            value={homes}
            aria-valuetext={label}
            onChange={(e) => setHomes(Number(e.target.value))}
          />
        </>
      }
    >
      <ul className={rows()}>
        {plans.map((plan) => {
          const recommended = plan.maxHomes === best;
          return (
            <li key={plan.id} className="py-7">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-4xl leading-none">{plan.name}</h3>
                <p className="font-serif text-4xl leading-none whitespace-nowrap lining-nums">
                  {euros(locale, plan.pricePerMonth)}
                  <span className="font-sans text-base text-muted">{t.perMonth}</span>
                </p>
              </div>
              <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  {recommended && (
                    <p className="text-base font-semibold text-olive-700">{t.recommended}</p>
                  )}
                  <p>{plural(locale, plan.maxHomes, t.upTo)}</p>
                  <p className="text-balance text-muted">
                    {plan.visitsIncluded > 0
                      ? plural(locale, plan.visitsIncluded, t.visits)
                      : t.noVisits}
                  </p>
                </div>
                <Link
                  className={button(recommended ? "primary" : "outline", "shrink-0")}
                  href={`/${locale}/demande-de-compte?formule=${plan.id}`}
                  aria-label={`${t.choose} (${plan.name})`}
                >
                  {t.choose}
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </Split>
  );
}
