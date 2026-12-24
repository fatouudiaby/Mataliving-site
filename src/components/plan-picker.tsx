"use client";

import Link from "next/link";
import { useState } from "react";
import { recommendedMax, type Plan } from "@/data/catalog";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { euros, plural } from "@/i18n/format";
import { button } from "./button";

const MOST = 12;

type Props = { locale: Locale; plans: Plan[]; t: Dictionary["plans"] };

export function PlanPicker({ locale, plans, t }: Props) {
  const [homes, setHomes] = useState(1);
  const best = recommendedMax(plans, homes);
  const count = plural(locale, homes, t.homes);
  const label = homes >= MOST ? t.orMore.replace("{homes}", count) : count;

  return (
    <>
      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-1">
        <label htmlFor="homes">{t.howMany}</label>
        <input
          id="homes"
          className="h-11 w-full max-w-72 cursor-pointer accent-olive-700"
          type="range"
          min={1}
          max={MOST}
          value={homes}
          aria-valuetext={label}
          onChange={(e) => setHomes(Number(e.target.value))}
        />
        <output htmlFor="homes" className="font-semibold">
          {label}
        </output>
      </div>
      <ul className="mt-6 grid pt-px pl-px sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => {
          const recommended = plan.maxHomes === best;
          return (
            <li
              key={plan.id}
              data-recommended={recommended || undefined}
              className="-mt-px -ml-px flex flex-col border border-line bg-paper p-6 transition-colors data-recommended:bg-mist"
            >
              <h3 className="text-3xl">{plan.name}</h3>
              <p className="min-h-6 text-sm font-semibold text-olive-700">
                {recommended && t.recommended}
              </p>
              <p className="mt-4 font-serif text-5xl leading-none">
                {euros(locale, plan.pricePerMonth)}
                <span className="font-sans text-sm text-muted">{t.perMonth}</span>
              </p>
              <p className="mt-5 text-sm">{plural(locale, plan.maxHomes, t.upTo)}</p>
              <p className="mt-2 text-sm text-muted">
                {plan.visitsIncluded > 0
                  ? plural(locale, plan.visitsIncluded, t.visits)
                  : t.noVisits}
              </p>
              <div className="mt-auto pt-6">
                <Link
                  className={button(recommended ? "primary" : "outline", "w-full")}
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
    </>
  );
}
