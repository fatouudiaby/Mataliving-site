import type { MetadataRoute } from "next";
import { siteUrl } from "./site";

/** Hors production (adresses de test Netlify), le site n'est pas indexé. */
export default function robots(): MetadataRoute.Robots {
  if (process.env.CONTEXT !== "production") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
