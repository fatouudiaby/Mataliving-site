"use server";

import { getPlans } from "@/data/catalog";
import { saveAccountRequest, saveContactMessage, type Delivery } from "@/data/requests";
import { parseAccount, parseContact, type FieldErrors } from "@/data/validation";

export type FormState =
  | { status: "idle" }
  | { status: "invalid"; errors: FieldErrors; values: Record<string, string> }
  | { status: "failed"; values: Record<string, string> }
  | { status: Delivery };

/** Ce que le visiteur a saisi, pour ne pas vider le formulaire en cas d'erreur. */
const typed = (form: FormData): Record<string, string> =>
  Object.fromEntries(
    [...form.entries()].filter(
      (e): e is [string, string] => typeof e[1] === "string" && !e[0].startsWith("$"),
    ),
  );

export async function sendContact(_: FormState, form: FormData): Promise<FormState> {
  const parsed = parseContact(form);
  if (!parsed.ok) return { status: "invalid", errors: parsed.errors, values: typed(form) };
  try {
    return { status: await saveContactMessage(parsed.value) };
  } catch (error) {
    console.error("Envoi du message impossible", error);
    return { status: "failed", values: typed(form) };
  }
}

export async function requestAccount(_: FormState, form: FormData): Promise<FormState> {
  const planIds = (await getPlans()).map((p) => p.id);
  const parsed = parseAccount(form, planIds);
  if (!parsed.ok) return { status: "invalid", errors: parsed.errors, values: typed(form) };
  try {
    return { status: await saveAccountRequest(parsed.value) };
  } catch (error) {
    console.error("Envoi de la demande impossible", error);
    return { status: "failed", values: typed(form) };
  }
}
