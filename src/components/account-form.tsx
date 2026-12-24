"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState, useState } from "react";
import { requestAccount } from "@/app/actions";
import type { Plan } from "@/data/catalog";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { euros, plural } from "@/i18n/format";
import { button } from "./button";
import {
  controlClass,
  FieldError,
  fieldState,
  FormDone,
  FormError,
  labelClass,
  TextField,
} from "./field";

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
  const [chosenId, setChosenId] = useState<string>();
  const initialId = plan.value ?? plans.find((p) => p.id === wanted)?.id ?? plans[0]?.id;
  const chosen = plans.find((p) => p.id === (chosenId ?? initialId));
  const notRented = fieldState(state, t.form, "notRented");

  if (state.status === "sent" || state.status === "demo") {
    return <FormDone text={state.status === "sent" ? t.account.success : t.demo} />;
  }
  return (
    <form className="space-y-5" action={action}>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label={t.form.lastName}
          {...field("lastName")}
          autoComplete="family-name"
          required
        />
        <TextField
          label={t.form.firstName}
          {...field("firstName")}
          autoComplete="given-name"
          required
        />
      </div>
      <TextField
        label={t.form.email}
        {...field("email")}
        type="email"
        autoComplete="email"
        required
      />
      <TextField label={t.form.phone} {...field("phone")} type="tel" autoComplete="tel" required />
      <div>
        <label className={labelClass} htmlFor="champ-plan">
          {t.form.plan}
        </label>
        <select
          className={controlClass}
          id="champ-plan"
          name="plan"
          key={plan.value ?? wanted}
          defaultValue={initialId}
          onChange={(e) => setChosenId(e.target.value)}
          aria-describedby="detail-formule"
        >
          {plans.map((p) => (
            <option key={p.id} value={p.id}>
              {`${p.name}, ${euros(locale, p.pricePerMonth)}${t.plans.perMonth}`}
            </option>
          ))}
        </select>
        {chosen && (
          <p className="mt-2 text-sm text-muted" id="detail-formule" aria-live="polite">
            {plural(locale, chosen.maxHomes, t.plans.upTo)}.{" "}
            {chosen.visitsIncluded > 0
              ? plural(locale, chosen.visitsIncluded, t.plans.visits)
              : t.plans.noVisits}
            .
          </p>
        )}
        <FieldError name="plan" text={plan.error} />
      </div>
      <div>
        <label className="flex min-h-11 items-center gap-3">
          <input
            className="size-5 shrink-0 accent-olive-700"
            type="checkbox"
            name="notRented"
            defaultChecked={notRented.value === "on"}
            aria-describedby={notRented.error ? "champ-notRented-erreur" : undefined}
            required
          />
          <span>{t.form.notRented}</span>
        </label>
        <FieldError name="notRented" text={notRented.error} />
      </div>
      {state.status === "failed" && <FormError text={t.form.errors.server} />}
      <button className={button("primary", "w-full sm:w-auto")} disabled={pending}>
        {pending ? t.form.sending : t.account.submit}
      </button>
      <p className="text-sm text-muted">
        {t.account.privacy}{" "}
        <Link className="underline" href={`/${locale}/legal/confidentialite`}>
          {t.legal.confidentialite}
        </Link>
        .
      </p>
    </form>
  );
}
