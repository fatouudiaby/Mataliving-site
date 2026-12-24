import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const legalDocs = ["mentions", "cgv", "confidentialite"] as const;
export type LegalDoc = (typeof legalDocs)[number];

export const isLegalDoc = (value: string): value is LegalDoc =>
  (legalDocs as readonly string[]).includes(value);

/** Lu pendant le build : les pages légales sont entièrement statiques. */
export const getLegalText = (doc: LegalDoc): string =>
  readFileSync(join(process.cwd(), "src/content/legal", `${doc}.txt`), "utf8");
