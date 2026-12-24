import Image from "next/image";
import Link from "next/link";
import { legalDocs } from "@/data/legal";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { Container } from "./container";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const links = [
    ...legalDocs.map((doc) => ({ href: `/${locale}/legal/${doc}`, label: t.legal[doc] })),
    { href: `/${locale}#contact`, label: t.nav.contact },
  ];
  return (
    <footer className="bg-olive-900 text-paper">
      <Container className="flex flex-col gap-8 py-12 sm:flex-row sm:items-center sm:justify-between">
        <Image
          className="h-20 w-auto self-start"
          src="/images/logo-clair.png"
          alt="Mata Living"
          width={560}
          height={417}
        />
        <ul className="flex flex-col text-sm sm:flex-row sm:flex-wrap sm:justify-end sm:gap-x-7">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link className="block py-3 underline-offset-4 hover:underline" href={href}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
