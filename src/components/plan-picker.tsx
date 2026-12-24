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
      <div className="mt-12 grid items-end gap-x-12 gap-y-4 sm:mt-16 lg:grid-cols-2">
        <div>
          <label htmlFor="homes" className="text-muted">
            {t.howMany}
          </label>
          <output
            htmlFor="homes"
            className="mt-1 block font-serif text-5xl leading-none lining-nums sm:text-6xl"
          >
            {label}
          </output>
        </div>
        <input
          id="homes"
          className="slider"
          type="range"
          min={1}
          max={MOST}
          value={homes}
          aria-valuetext={label}
          onChange={(e) => setHomes(Number(e.target.value))}
        />
      </div>
      <ul className="mt-10 border-t border-ink">
        {plans.map((plan) => {
          const recommended = plan.maxHomes === best;
          return (
            <li
              key={plan.id}
              className="grid grid-cols-2 items-center gap-x-6 gap-y-5 border-b border-line py-7 lg:grid-cols-[1.1fr_1.6fr_0.9fr_auto] lg:py-8"
            >
              <div>
                <h3 className="text-4xl leading-none sm:text-5xl">{plan.name}</h3>
                {recommended && (
                  <p className="mt-2 text-sm font-semibold text-olive-700">{t.recommended}</p>
                )}
              </div>
              <p className="text-right font-serif text-4xl lining-nums leading-none whitespace-nowrap sm:text-5xl lg:order-3">
                {euros(locale, plan.pricePerMonth)}
                <span className="font-sans text-sm text-muted">{t.perMonth}</span>
              </p>
              <div className="col-span-2 leading-relaxed lg:order-2 lg:col-span-1">
                <p>{plural(locale, plan.maxHomes, t.upTo)}</p>
                <p className="text-balance text-muted">
                  {plan.visitsIncluded > 0
                    ? plural(locale, plan.visitsIncluded, t.visits)
                    : t.noVisits}
                </p>
              </div>
              <Link
                className={button(
                  recommended ? "primary" : "outline",
                  "col-span-2 lg:order-4 lg:col-span-1",
                )}
                href={`/${locale}/demande-de-compte?formule=${plan.id}`}
                aria-label={`${t.choose} (${plan.name})`}
              >
                {t.choose}
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
