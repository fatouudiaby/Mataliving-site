import Link from "next/link";
import type { Dictionary } from "@/i18n";
import { intlLocale, type Locale } from "@/i18n/config";

/** Date fictive, commune à l'aperçu et à l'exemple complet. */
export const EXAMPLE_VISIT = new Date("2026-12-08T09:00:00Z");

/** Exemple du document que le client reçoit après chaque passage. */
export function VisitReport({ locale, t }: { locale: Locale; t: Dictionary["report"] }) {
  const date = new Intl.DateTimeFormat(intlLocale[locale], {
    dateStyle: "full",
    timeZone: "UTC",
  }).format(EXAMPLE_VISIT);

  return (
    <figure className="animate-arrive rounded-2xl bg-paper p-5 text-ink sm:p-6">
      <figcaption className="flex items-baseline justify-between gap-4">
        <span className="font-serif text-2xl leading-none">{t.title}</span>
        <span className="text-xs text-muted">{t.example}</span>
      </figcaption>
      <p className="mt-1.5 text-sm text-muted first-letter:uppercase">{date}</p>
      <ul className="mt-5 text-sm">
        {t.checks.map(({ label, result }, i) => (
          <li key={label} className="flex items-center gap-3 border-t border-line py-2.5">
            <svg
              viewBox="0 0 16 16"
              className="size-4 shrink-0 animate-tick text-olive-700"
              style={{ animationDelay: `${400 + i * 130}ms` }}
              aria-hidden="true"
            >
              <path
                d="M2.5 8.5 6.5 12.5 13.5 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
              />
            </svg>
            <span className="flex-1">{label}</span>
            <span className="text-right text-muted">{result}</span>
          </li>
        ))}
        <li className="flex gap-3 border-t border-brass pt-3">
          <span className="flex-1">{t.keysLabel}</span>
          <span className="text-right font-semibold">{t.keys}</span>
        </li>
      </ul>
      <div className="mt-1 -mb-3 flex flex-wrap items-center justify-between gap-x-4 text-sm">
        <span className="text-muted">{t.photos}</span>
        <Link className="py-3 underline underline-offset-4" href={`/${locale}/exemple-de-rapport`}>
          {t.seeFull}
        </Link>
      </div>
    </figure>
  );
}
