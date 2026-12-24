import type { ReactNode } from "react";

/** Largeur et marges communes à toutes les zones de la page. */
export const Container = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;

export const SectionTitle = ({ children }: { children: ReactNode }) => (
  <h2 className="text-4xl leading-[1.08] sm:text-5xl">{children}</h2>
);
