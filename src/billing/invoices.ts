import type { Cents } from "./money";
import { grossOf, netFromGross, type Amount } from "./totals";

export type InvoiceStatus = "deposit_due" | "due" | "paid" | "cancelled";
export type Refusal = "invalid_amount" | "exceeds_balance" | "cancelled";
export type Outcome<T> = { ok: true; value: T } | { ok: false; reason: Refusal };

/**
 * Une facture émise ne se modifie pas et ne se supprime pas : ses montants ne
 * changent plus, seuls des paiements et des avoirs s'y ajoutent.
 */
export type Invoice = {
  amount: Amount;
  deposit: Cents;
  /** Montants TTC. */
  payments: Cents[];
  credits: Cents[];
};

const sum = (values: Cents[]): Cents => values.reduce((a, b) => a + b, 0);

/** Part de la facture qui n'a pas encore fait l'objet d'un avoir. */
export const creditable = (invoice: Invoice): Cents =>
  grossOf(invoice.amount) - sum(invoice.credits);

/** Reste à payer, avoirs déduits. */
export const balance = (invoice: Invoice): Cents =>
  Math.max(0, creditable(invoice) - sum(invoice.payments));

export function invoiceStatus(invoice: Invoice): InvoiceStatus {
  if (invoice.credits.length > 0 && creditable(invoice) <= 0) return "cancelled";
  if (balance(invoice) === 0) return "paid";
  return sum(invoice.payments) < invoice.deposit ? "deposit_due" : "due";
}

const isAmount = (value: Cents) => Number.isInteger(value) && value > 0;

export function addPayment(invoice: Invoice, paid: Cents): Outcome<Invoice> {
  if (invoiceStatus(invoice) === "cancelled") return { ok: false, reason: "cancelled" };
  if (!isAmount(paid)) return { ok: false, reason: "invalid_amount" };
  if (paid > balance(invoice)) return { ok: false, reason: "exceeds_balance" };
  return { ok: true, value: { ...invoice, payments: [...invoice.payments, paid] } };
}

/** Avoir total ou partiel, exprimé en TTC, au taux de TVA de la facture d'origine. */
export function addCredit(
  invoice: Invoice,
  gross: Cents,
): Outcome<{ invoice: Invoice; credit: Amount }> {
  if (!isAmount(gross)) return { ok: false, reason: "invalid_amount" };
  if (gross > creditable(invoice)) return { ok: false, reason: "exceeds_balance" };
  const { vatRate } = invoice.amount;
  return {
    ok: true,
    value: {
      invoice: { ...invoice, credits: [...invoice.credits, gross] },
      credit: { net: netFromGross(gross, vatRate), vatRate },
    },
  };
}
