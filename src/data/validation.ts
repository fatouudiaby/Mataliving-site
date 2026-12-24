import type { Dictionary } from "@/i18n";
import type { AccountRequest, ContactMessage } from "./requests";

export type ErrorKey = keyof Dictionary["form"]["errors"];
export type FieldErrors = Record<string, ErrorKey>;
type Result<T> = { ok: true; value: T } | { ok: false; errors: FieldErrors };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function reader(form: FormData) {
  const errors: FieldErrors = {};
  const text = (name: string, { required = true, max = 120, min = 0 } = {}): string => {
    const raw = form.get(name);
    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value) {
      if (required) errors[name] = "required";
    } else if (value.length < min) errors[name] = "tooShort";
    else if (value.length > max) errors[name] = "tooLong";
    return value;
  };
  const email = (name: string): string => {
    const value = text(name, { max: 254 });
    if (value && !errors[name] && !EMAIL.test(value)) errors[name] = "email";
    return value;
  };
  const done = <T>(value: T): Result<T> =>
    Object.keys(errors).length ? { ok: false, errors } : { ok: true, value };
  return { errors, text, email, done };
}

export function parseContact(form: FormData): Result<ContactMessage> {
  const r = reader(form);
  return r.done({
    name: r.text("name"),
    email: r.email("email"),
    phone: r.text("phone", { required: false, max: 30 }) || null,
    body: r.text("body", { min: 5, max: 4000 }),
  });
}

export function parseAccount(form: FormData, planIds: string[]): Result<AccountRequest> {
  const r = reader(form);
  const value = {
    lastName: r.text("lastName"),
    firstName: r.text("firstName"),
    email: r.email("email"),
    phone: r.text("phone", { max: 30 }),
    planId: r.text("plan"),
  };
  if (!planIds.includes(value.planId)) r.errors.plan = "plan";
  if (form.get("notRented") !== "on") r.errors.notRented = "notRented";
  return r.done(value);
}
