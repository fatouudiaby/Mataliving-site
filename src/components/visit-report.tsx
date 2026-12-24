import type { Dictionary } from "@/i18n";
import { intlLocale, type Locale } from "@/i18n/config";

const EXAMPLE_VISIT = new Date("2026-12-08T09:00:00Z");

/** Exemple du document que le client reçoit après chaque passage. */
export function VisitReport({ locale, t }: { locale: Locale; t: Dictionary["report"] }) {
  const date = new Intl.DateTimeFormat(intlLocale[locale], {
    dateStyle: "full",
    timeZone: "UTC",
  }).format(EXAMPLE_VISIT);

  return (
    <figure className="animate-arrive bg-paper p-6 text-ink shadow-xl shadow-olive-900/25">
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
      <p className="mt-3 text-sm text-muted">{t.photos}</p>
    </figure>
  );
}
