const base =
  "inline-flex min-h-11 items-center justify-center rounded-sm px-5 text-sm font-semibold whitespace-nowrap transition-colors disabled:cursor-progress disabled:opacity-60";

const variants = {
  primary: "bg-olive-700 text-white hover:bg-olive-900",
  outline: "border border-olive-700 text-olive-700 hover:bg-mist",
  /** Sur fond olive. */
  light: "bg-paper text-olive-900 hover:bg-sage",
  lightOutline: "border border-sage text-paper hover:bg-olive-700",
};

/** Classes d'un bouton, utilisables sur un lien comme sur un <button>. */
export const button = (variant: keyof typeof variants = "primary", extra = "") =>
  `${base} ${variants[variant]} ${extra}`;
