import Link from "next/link";
import { legalDocs } from "@/data/legal";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <footer className="foot">
      © Mata Living —{" "}
      {legalDocs.map((doc) => (
        <span key={doc}>
          <Link href={`/${locale}/legal/${doc}`}>{t.legal[doc]}</Link> ·{" "}
        </span>
      ))}
      <Link href={`/${locale}#contact`}>{t.nav.contact}</Link>
    </footer>
  );
}
