export type QuoteStatus = "pending" | "accepted" | "declined" | "expired" | "cancelled";

const VALIDITY_DAYS = 30;

/** Dernier jour de validité, au format AAAA-MM-JJ. */
export function validUntil(issuedOn: string): string {
  const date = new Date(`${issuedOn}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + VALIDITY_DAYS);
  return date.toISOString().slice(0, 10);
}

/** Un devis en attente expire de lui-même le lendemain de son dernier jour. */
export const quoteStatus = (stored: QuoteStatus, issuedOn: string, today: string): QuoteStatus =>
  stored === "pending" && today > validUntil(issuedOn) ? "expired" : stored;
