"use client";

import Link from "next/link";
import { useState } from "react";
import { recommendedMax, type Plan } from "@/data/catalog";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { euros, plural } from "@/i18n/format";

const MOST = 12;

type Props = { locale: Locale; plans: Plan[]; t: Dictionary["plans"] };

export function PlanPicker({ locale, plans, t }: Props) {
  const [homes, setHomes] = useState(1);
  const best = recommendedMax(plans, homes);
  const count = plural(locale, homes, t.homes);
  const label = homes >= MOST ? t.orMore.replace("{homes}", count) : count;

  return (
    <>
      <div className="pick">
        <label htmlFor="homes">{t.howMany}</label>
        <input
          id="homes"
          type="range"
          min={1}
          max={MOST}
          value={homes}
          aria-valuetext={label}
          onChange={(e) => setHomes(Number(e.target.value))}
        />
        <b>{label}</b>
      </div>
      <div className="cards">
        {plans.map((plan) => (
          <div key={plan.id} className={`card pl${plan.maxHomes === best ? " reco" : ""}`}>
            <span className="tagreco">{t.recommended}</span>
            <h3>{plan.name}</h3>
            <div className="price">
              {euros(locale, plan.pricePerMonth)}
              <small>{t.perMonth}</small>
            </div>
            <p>{plural(locale, plan.maxHomes, t.upTo)}</p>
            {plan.visitsIncluded > 0 && <p>{plural(locale, plan.visitsIncluded, t.visits)}</p>}
            <Link
              className="btn s choose"
              href={`/${locale}/demande-de-compte?formule=${plan.id}`}
              aria-label={`${t.choose} : ${plan.name}`}
            >
              {t.choose}
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}
