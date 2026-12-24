"use client";

import Link from "next/link";
import { useActionState } from "react";
import { sendContact } from "@/app/actions";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { Field, fieldState } from "./field";

type Props = { locale: Locale; t: Pick<Dictionary, "form" | "contact" | "demo" | "legal"> };

export function ContactForm({ locale, t }: Props) {
  const [state, action, pending] = useActionState(sendContact, { status: "idle" });
  const field = (name: string) => {
    const { value, error } = fieldState(state, t.form, name);
    return { name, error, defaultValue: value };
  };

  if (state.status === "sent" || state.status === "demo") {
    return (
      <p className="pan form" role="status">
        {state.status === "sent" ? t.contact.success : t.demo}
      </p>
    );
  }
  return (
    <form className="pan form" action={action}>
      <Field label={t.form.lastName} {...field("name")} autoComplete="name" required />
      <Field label={t.form.email} {...field("email")} type="email" autoComplete="email" required />
      <Field label={t.form.phoneOptional} {...field("phone")} type="tel" autoComplete="tel" />
      <Field label={t.form.message} {...field("body")} multiline rows={4} minLength={5} required />
      {state.status === "failed" && (
        <p className="err" role="alert">
          {t.form.errors.server}
        </p>
      )}
      <button className="btn" disabled={pending}>
        {pending ? t.form.sending : t.form.send}
      </button>
      <p className="fine">
        {t.contact.privacy}{" "}
        <Link href={`/${locale}/legal/confidentialite`}>{t.legal.confidentialite}</Link>.
      </p>
    </form>
  );
}
