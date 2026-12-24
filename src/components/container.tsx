import type { ReactNode } from "react";

/** Largeur et marges communes à toutes les zones de la page. */
export const Container = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;

/** Surtitre en petites capitales. */
export const Eyebrow = ({ children, onOlive }: { children: ReactNode; onOlive?: boolean }) => (
  <p
    className={`text-xs font-semibold tracking-[0.18em] uppercase ${onOlive ? "text-brass-light" : "text-olive-700"}`}
  >
    {children}
  </p>
);

type HeadingProps = { eyebrow: string; title: string; lead?: string; onOlive?: boolean };

/** Début de section, toujours dans le même ordre : surtitre, titre, introduction. */
export const SectionHeading = ({ eyebrow, title, lead, onOlive }: HeadingProps) => (
  <div className="max-w-3xl">
    <Eyebrow onOlive={onOlive}>{eyebrow}</Eyebrow>
    <h2 className="mt-4 text-[2.75rem] leading-none tracking-[-0.01em] sm:text-6xl">{title}</h2>
    {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{lead}</p>}
  </div>
);
