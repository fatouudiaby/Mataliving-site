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
  <div>
    <Eyebrow onOlive={onOlive}>{eyebrow}</Eyebrow>
    <h2 className="mt-4 text-[2.75rem] leading-[1.02] tracking-[-0.01em] lg:text-[3.25rem]">
      {title}
    </h2>
    {lead && <p className="mt-5 text-lg leading-relaxed text-muted">{lead}</p>}
  </div>
);

/** Structure de toutes les sections : le titre à gauche, le contenu à droite. */
export const Split = ({ aside, children }: { aside: ReactNode; children: ReactNode }) => (
  <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
    <div className="lg:col-span-5">
      <div className="max-w-xl lg:sticky lg:top-32">{aside}</div>
    </div>
    <div className="lg:col-span-7">{children}</div>
  </div>
);

/** Une information par ligne, séparée par un filet discret. Le premier et le dernier n'en ont pas au bord. */
export const rows = (onOlive = false) =>
  `divide-y text-lg leading-relaxed *:first:pt-0 *:last:pb-0 ${onOlive ? "divide-paper/12" : "divide-ink/10"}`;
