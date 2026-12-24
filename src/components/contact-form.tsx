"use client";

import Link from "next/link";
import { useActionState } from "react";
import { sendContact } from "@/app/actions";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { button } from "./button";
import { fieldState, FormDone, FormError, TextArea, TextField } from "./field";

type Props = { locale: Locale; t: Pick<Dictionary, "form" | "contact" | "demo" | "legal"> };

export function ContactForm({ locale, t }: Props) {
  const [state, action, pending] = useActionState(sendContact, { status: "idle" });
  const field = (name: string) => {
    const { value, error } = fieldState(state, t.form, name);
    return { name, error, defaultValue: value };
  };

  if (state.status === "sent" || state.status === "demo") {
    return <FormDone text={state.status === "sent" ? t.contact.success : t.demo} />;
  }
  return (
    <form className="max-w-xl space-y-5" action={action}>
      <TextField label={t.form.fullName} {...field("name")} autoComplete="name" required />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label={t.form.email}
          {...field("email")}
          type="email"
          autoComplete="email"
          required
        />
        <TextField label={t.form.phoneOptional} {...field("phone")} type="tel" autoComplete="tel" />
      </div>
      <TextArea label={t.form.message} {...field("body")} rows={5} minLength={5} required />
      {state.status === "failed" && <FormError text={t.form.errors.server} />}
      <button className={button("primary", "w-full")} disabled={pending}>
        {pending ? t.form.sending : t.form.send}
      </button>
      <p className="text-sm text-muted">
        {t.contact.privacy}{" "}
        <Link className="underline" href={`/${locale}/legal/confidentialite`}>
          {t.legal.confidentialite}
        </Link>
        .
      </p>
    </form>
  );
}
