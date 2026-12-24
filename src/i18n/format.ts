import { intlLocale, type Locale } from "./config";

type Plural = { one: string; other: string };

/** Choisit singulier ou pluriel, puis remplace {n}. */
export function plural(locale: Locale, n: number, forms: Plural): string {
  const rule = new Intl.PluralRules(intlLocale[locale]).select(n);
  return (rule === "one" ? forms.one : forms.other).replace("{n}", String(n));
}

export const euros = (locale: Locale, amount: number): string =>
  new Intl.NumberFormat(intlLocale[locale], {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
