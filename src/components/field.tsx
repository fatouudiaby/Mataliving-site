import type { ComponentProps } from "react";
import type { FormState } from "@/app/actions";
import type { Dictionary } from "@/i18n";

/** Valeur déjà saisie et message d'erreur d'un champ, d'après la réponse du serveur. */
export function fieldState(state: FormState, t: Dictionary["form"], name: string) {
  const key = state.status === "invalid" ? state.errors[name] : undefined;
  return {
    value: "values" in state ? state.values[name] : undefined,
    error: key && t.errors[key],
  };
}

export const labelClass = "mb-1.5 block text-sm font-semibold";
export const controlClass =
  "block min-h-11 w-full rounded-sm border border-muted/60 bg-white px-3 py-2.5 aria-invalid:border-danger";

type Common = { label: string; name: string; error?: string };

/** Attributs qui relient le champ à son message d'erreur. */
const link = (name: string, error?: string) => ({
  id: `champ-${name}`,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `champ-${name}-erreur` : undefined,
});

export function TextField({ label, error, ...props }: Common & ComponentProps<"input">) {
  return (
    <div>
      <label className={labelClass} htmlFor={`champ-${props.name}`}>
        {label}
      </label>
      <input className={controlClass} {...props} {...link(props.name, error)} />
      <FieldError name={props.name} text={error} />
    </div>
  );
}

export function TextArea({ label, error, ...props }: Common & ComponentProps<"textarea">) {
  return (
    <div>
      <label className={labelClass} htmlFor={`champ-${props.name}`}>
        {label}
      </label>
      <textarea className={controlClass} {...props} {...link(props.name, error)} />
      <FieldError name={props.name} text={error} />
    </div>
  );
}

export const FieldError = ({ name, text }: { name: string; text?: string }) =>
  text ? (
    <p className="mt-1.5 text-sm text-danger" id={`champ-${name}-erreur`}>
      {text}
    </p>
  ) : null;

export const FormError = ({ text }: { text: string }) => (
  <p className="text-sm text-danger" role="alert">
    {text}
  </p>
);

export const FormDone = ({ text }: { text: string }) => (
  <p className="border-l-2 border-olive-700 bg-mist p-5" role="status">
    {text}
  </p>
);
