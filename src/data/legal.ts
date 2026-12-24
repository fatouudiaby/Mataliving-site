import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const legalDocs = ["mentions", "cgv", "confidentialite"] as const;
export type LegalDoc = (typeof legalDocs)[number];

export const isLegalDoc = (value: string): value is LegalDoc =>
  (legalDocs as readonly string[]).includes(value);

export type LegalBlock = { type: "text"; text: string } | { type: "list"; items: string[] };
export type LegalSection = { id: string; title: string; blocks: LegalBlock[] };

const BULLET = "• ";

/**
 * Une section par paragraphe du fichier : la première ligne est le titre, les lignes
 * commençant par « • » forment une liste.
 */
export function parseLegalText(source: string): LegalSection[] {
  return source
    .trim()
    .split(/\n\s*\n/)
    .map((paragraph, i) => {
      const [title, ...lines] = paragraph.split("\n");
      const blocks: LegalBlock[] = [];
      for (const line of lines) {
        const last = blocks.at(-1);
        if (!line.startsWith(BULLET)) blocks.push({ type: "text", text: line });
        else if (last?.type === "list") last.items.push(line.slice(BULLET.length));
        else blocks.push({ type: "list", items: [line.slice(BULLET.length)] });
      }
      return { id: `section-${i + 1}`, title, blocks };
    });
}

/** Lu pendant le build : les pages légales sont entièrement statiques. */
export const getLegalSections = (doc: LegalDoc): LegalSection[] =>
  parseLegalText(readFileSync(join(process.cwd(), "src/content/legal", `${doc}.txt`), "utf8"));
