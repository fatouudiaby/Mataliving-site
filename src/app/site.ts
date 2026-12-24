import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/config";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mataliving.fr";
export const contactEmail = "contact@mataliving.fr";

/** Adresse canonique et versions linguistiques d'une page (« path » sans la langue). */
export function alternates(locale: Locale, path = ""): Metadata["alternates"] {
  return {
    canonical: `/${locale}${path}`,
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
      "x-default": `/fr${path}`,
    },
  };
}
