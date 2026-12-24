"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { requestAccount } from "@/app/actions";
import type { Plan } from "@/data/catalog";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { euros, plural } from "@/i18n/format";
import { Field, FieldError, fieldState } from "./field";

type Props = {
  locale: Locale;
  plans: Plan[];
  t: Pick<Dictionary, "form" | "account" | "demo" | "legal" | "plans">;
};

export function AccountForm({ locale, plans, t }: Props) {
  const wanted = useSearchParams().get("formule");
  const [state, action, pending] = useActionState(requestAccount, { status: "idle" });
  const field = (name: string) => {
    const { value, error } = fieldState(state, t.form, name);
    return { name, error, defaultValue: value };
  };
  const plan = fieldState(state, t.form, "plan");
  const notRented = fieldState(state, t.form, "notRented");

  if (state.status === "sent" || state.status === "demo") {
    return (
      <p className="pan form" role="status">
        {state.status === "sent" ? t.account.success : t.demo}
      </p>
    );
  }
  return (
    <form className="pan form" action={action}>
      <Field label={t.form.lastName} {...field("lastName")} autoComplete="family-name" required />
      <Field label={t.form.firstName} {...field("firstName")} autoComplete="given-name" required />
      <Field label={t.form.email} {...field("email")} type="email" autoComplete="email" required />
      <Field label={t.form.phone} {...field("phone")} type="tel" autoComplete="tel" required />
      <label htmlFor="champ-plan">{t.form.plan}</label>
      <select
        id="champ-plan"
        name="plan"
        key={plan.value ?? wanted}
        defaultValue={plan.value ?? plans.find((p) => p.id === wanted)?.id ?? plans[0]?.id}
      >
        {plans.map((p) => (
          <option key={p.id} value={p.id}>
            {`${p.name} — ${plural(locale, p.maxHomes, t.plans.upTo)} — ${euros(locale, p.pricePerMonth)}${t.plans.perMonth}`}
          </option>
        ))}
      </select>
      <FieldError id="champ-plan-erreur" text={plan.error} />
      <label className="check">
        <input
          type="checkbox"
          name="notRented"
          defaultChecked={notRented.value === "on"}
          aria-describedby={notRented.error ? "champ-notRented-erreur" : undefined}
          required
        />
        <span>{t.form.notRented}</span>
      </label>
      <FieldError id="champ-notRented-erreur" text={notRented.error} />
      {state.status === "failed" && (
        <p className="err" role="alert">
          {t.form.errors.server}
        </p>
      )}
      <button className="btn" disabled={pending}>
        {pending ? t.form.sending : t.account.submit}
      </button>
      <p className="fine">
        {t.account.privacy}{" "}
        <Link href={`/${locale}/legal/confidentialite`}>{t.legal.confidentialite}</Link>.
      </p>
    </form>
  );
}
