import type { MetadataRoute } from "next";
import { legalDocs } from "@/data/legal";
import { locales } from "@/i18n/config";
import { siteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/demande-de-compte",
    "/exemple-de-rapport",
    ...legalDocs.map((d) => `/legal/${d}`),
  ];
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`])),
      },
    })),
  );
}
