"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { requestAccount } from "@/app/actions";
import type { Plan } from "@/data/catalog";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { euros, plural } from "@/i18n/format";
import { button } from "./button";
import {
  CheckboxField,
  ChoiceList,
  FieldSet,
  fieldState,
  FormDone,
  FormError,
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
  const wantedId = plan.value ?? plans.find((p) => p.id === wanted)?.id ?? plans[0]?.id;
  const choices = plans.map((p) => ({
    value: p.id,
    title: p.name,
    details: [
      plural(locale, p.maxHomes, t.plans.upTo),
      p.visitsIncluded > 0 ? plural(locale, p.visitsIncluded, t.plans.visits) : t.plans.noVisits,
    ],
    aside: `${euros(locale, p.pricePerMonth)}${t.plans.perMonth}`,
  }));
  const notRented = fieldState(state, t.form, "notRented");

  if (state.status === "sent" || state.status === "demo") {
    return <FormDone text={state.status === "sent" ? t.account.success : t.demo} />;
  }
  return (
    <form className="max-w-xl space-y-10" action={action}>
      <FieldSet legend={t.account.details}>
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
        <TextField
          label={t.form.phone}
          {...field("phone")}
          type="tel"
          autoComplete="tel"
          required
        />
      </FieldSet>
      <FieldSet legend={t.form.plan}>
        <ChoiceList
          key={wantedId}
          name="plan"
          choices={choices}
          defaultValue={wantedId}
          error={plan.error}
        />
        <CheckboxField
          label={t.form.notRented}
          name="notRented"
          error={notRented.error}
          defaultChecked={notRented.value === "on"}
          required
        />
      </FieldSet>
      <div className="space-y-4">
        {state.status === "failed" && <FormError text={t.form.errors.server} />}
        <button className={button("primary", "w-full")} disabled={pending}>
          {pending ? t.form.sending : t.account.submit}
        </button>
        <p className="text-sm text-muted">
          {t.account.privacy}{" "}
          <Link className="underline" href={`/${locale}/legal/confidentialite`}>
            {t.legal.confidentialite}
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
