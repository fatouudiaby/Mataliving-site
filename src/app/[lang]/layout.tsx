import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, locales } from "@/i18n/config";
import { siteUrl } from "../site";
import "@/styles/fonts.css";
import "@/styles/site.css";
import "@/styles/additions.css";

export const viewport: Viewport = { themeColor: "#46503f" };

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: meta.title, template: "%s — Mata Living" },
    description: meta.description,
    openGraph: {
      type: "website",
      siteName: "Mata Living",
      locale: lang,
      title: meta.title,
      description: meta.description,
      images: ["/images/photo-accueil.jpg"],
    },
  };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
