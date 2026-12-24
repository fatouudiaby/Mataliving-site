import { describe, expect, it } from "vitest";
import { coordinationFee, defaultCoordination } from "./coordination";
import { addCredit, addPayment, balance, invoiceStatus, type Invoice } from "./invoices";
import { toCents } from "./money";
import { quoteStatus, validUntil } from "./quotes";
import { amountOfLines, depositOf, grossOf, vatOf } from "./totals";

const line = (euros: number, quantity = 1) => ({
  label: "Prestation",
  quantity,
  unitPrice: toCents(euros),
});
const vat = (pricesIncludeVat: boolean) => ({ enabled: true, rate: 20, pricesIncludeVat });
const noVat = { enabled: false, rate: 20, pricesIncludeVat: false };

const invoice = (over: Partial<Invoice> = {}): Invoice => ({
  amount: { net: 10000, vatRate: 0 },
  deposit: 0,
  payments: [],
  credits: [],
  ...over,
});

describe("montants", () => {
  it("n'ajoute pas de TVA en franchise en base", () => {
    const amount = amountOfLines([line(45, 2), line(9.99)], noVat);
    expect(amount).toEqual({ net: 9999, vatRate: 0 });
    expect(vatOf(amount)).toBe(0);
  });
  it("ajoute la TVA à des prix HT", () => {
    const amount = amountOfLines([line(100)], vat(false));
    expect([amount.net, vatOf(amount), grossOf(amount)]).toEqual([10000, 2000, 12000]);
  });
  it("extrait la TVA de prix TTC", () => {
    const amount = amountOfLines([line(100)], vat(true));
    expect([amount.net, vatOf(amount), grossOf(amount)]).toEqual([8333, 1667, 10000]);
  });
  it("garde le taux figé quand le réglage change ensuite", () => {
    const before = amountOfLines([line(100)], noVat);
    amountOfLines([line(100)], vat(false));
    expect(grossOf(before)).toBe(10000);
  });
  it("convertit les euros sans erreur de virgule", () => {
    expect([toCents(1.005), toCents(0.1 + 0.2), toCents(19.99)]).toEqual([101, 30, 1999]);
  });
  it("calcule l'acompte de 30 % sur le TTC", () => {
    expect(depositOf({ net: 24000, vatRate: 20 })).toBe(8640);
  });
});

describe("devis", () => {
  it("reste valable 30 jours, y compris au changement d'année", () => {
    expect(validUntil("2026-12-24")).toBe("2027-01-23");
  });
  it("expire le lendemain du dernier jour, sauf s'il a reçu une réponse", () => {
    expect(quoteStatus("pending", "2026-12-24", "2027-01-23")).toBe("pending");
    expect(quoteStatus("pending", "2026-12-24", "2027-01-24")).toBe("expired");
    expect(quoteStatus("accepted", "2026-12-24", "2027-06-01")).toBe("accepted");
  });
});

describe("paiements", () => {
  const after = (start: Invoice, paid: number) => {
    const result = addPayment(start, paid);
    if (!result.ok) throw new Error(result.reason);
    return invoiceStatus(result.value);
  };
  it("sans acompte, un paiement partiel laisse la facture à régler", () => {
    expect(after(invoice(), 4000)).toBe("due");
  });
  it("suit l'acompte, puis le solde", () => {
    expect(invoiceStatus(invoice({ deposit: 3000 }))).toBe("deposit_due");
    expect(after(invoice({ deposit: 3000 }), 1000)).toBe("deposit_due");
    expect(after(invoice({ deposit: 3000 }), 3000)).toBe("due");
    expect(after(invoice({ deposit: 3000, payments: [3000] }), 7000)).toBe("paid");
  });
  it("refuse un trop-perçu et un montant nul ou négatif", () => {
    expect(addPayment(invoice({ payments: [6000] }), 4001)).toEqual({
      ok: false,
      reason: "exceeds_balance",
    });
    for (const bad of [0, -5, 1.5, Number.NaN]) {
      expect(addPayment(invoice(), bad)).toEqual({ ok: false, reason: "invalid_amount" });
    }
  });
});

describe("avoirs", () => {
  it("ne dépasse jamais la facture, même en plusieurs fois", () => {
    const start = invoice({ credits: [8000] });
    expect(addCredit(start, 2001)).toEqual({ ok: false, reason: "exceeds_balance" });
    expect(addCredit(start, 2000).ok).toBe(true);
  });
  it("annule la facture une fois entièrement créditée, et bloque les paiements", () => {
    const cancelled = invoice({ credits: [8000, 2000] });
    expect(invoiceStatus(cancelled)).toBe("cancelled");
    expect(addPayment(cancelled, 100)).toEqual({ ok: false, reason: "cancelled" });
  });
  it("réduit le reste à payer", () => {
    expect(balance(invoice({ credits: [2000], payments: [5000] }))).toBe(3000);
  });
  it("reprend le taux de TVA de la facture", () => {
    const result = addCredit(invoice({ amount: { net: 10000, vatRate: 20 } }), 6000);
    expect(result.ok && result.value.credit).toEqual({ net: 5000, vatRate: 20 });
  });
});

describe("coordination de travaux", () => {
  const fee = (euros: number, cap = defaultCoordination.cap) =>
    coordinationFee(toCents(euros), { ...defaultCoordination, cap });
  it("applique le taux, le minimum ou le plafond", () => {
    expect(fee(800)).toEqual({ fee: 12000, appliedRule: "rate" });
    expect(fee(90)).toEqual({ fee: 2500, appliedRule: "min" });
    expect(fee(8000)).toEqual({ fee: 40000, appliedRule: "cap" });
  });
  it("n'a pas de plafond quand il vaut 0", () => {
    expect(fee(8000, 0)).toEqual({ fee: 120000, appliedRule: "rate" });
  });
});
