import { percent, type Cents } from "./money";

export type VatSettings = {
  /** Faux : franchise en base, article 293 B du CGI. */
  enabled: boolean;
  rate: number;
  /** Les prix saisis sont-ils TTC ? */
  pricesIncludeVat: boolean;
};

export type Line = { label: string; quantity: number; unitPrice: Cents };

/** Montant d'un document. Le taux y est figé à l'émission et ne change plus ensuite. */
export type Amount = { net: Cents; vatRate: number };

export const grossOf = ({ net, vatRate }: Amount): Cents => net + percent(net, vatRate);
export const vatOf = (amount: Amount): Cents => grossOf(amount) - amount.net;

const netFromGross = (gross: Cents, vatRate: number): Cents =>
  Math.round(gross / (1 + vatRate / 100));

export function amountOfLines(lines: Line[], vat: VatSettings): Amount {
  const entered = Math.round(lines.reduce((sum, l) => sum + l.quantity * l.unitPrice, 0));
  if (!vat.enabled) return { net: entered, vatRate: 0 };
  return {
    net: vat.pricesIncludeVat ? netFromGross(entered, vat.rate) : entered,
    vatRate: vat.rate,
  };
}

const DEPOSIT_RATE = 30;

/** Acompte demandé quand un devis est accepté : 30 % du TTC. */
export const depositOf = (quote: Amount): Cents => percent(grossOf(quote), DEPOSIT_RATE);

export { netFromGross };
