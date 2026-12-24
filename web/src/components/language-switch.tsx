"use client";

import { usePathname, useRouter } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";

/** Change de langue en restant sur la même page. */
export function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const router = useRouter();
  return (
    <select
      className="lsel"
      aria-label={label}
      value={locale}
      onChange={(e) => {
        const rest = pathname.split("/").slice(2).join("/");
        router.push(`/${e.target.value}${rest ? `/${rest}` : ""}`);
      }}
    >
      {locales.map((l) => (
        <option key={l} value={l}>
          {l.toUpperCase()}
        </option>
      ))}
    </select>
  );
}
