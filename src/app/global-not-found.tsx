import type { Metadata } from "next";
import { NotFoundMessage } from "@/components/not-found-message";
import "@/styles/globals.css";

export const metadata: Metadata = { title: "404 — Mata Living" };

export default function GlobalNotFound() {
  return (
    <html lang="fr">
      <body>
        <NotFoundMessage />
      </body>
    </html>
  );
}
