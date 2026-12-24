import type { ComponentProps, ReactNode } from "react";
import type { FormState } from "@/app/actions";
import type { Dictionary } from "@/i18n";

/*
 * Champs de formulaire, d'après les composants Field, Input et Checkbox de shadcn/ui, aux
 * couleurs de la marque. Les contrôles restent ceux du navigateur : aucune dépendance.
 */

/** Valeur déjà saisie et message d'erreur d'un champ, d'après la réponse du serveur. */
export function fieldState(state: FormState, t: Dictionary["form"], name: string) {
  const key = state.status === "invalid" ? state.errors[name] : undefined;
  return {
    value: "values" in state ? state.values[name] : undefined,
    error: key && t.errors[key],
  };
}

const surface = "border border-muted/70 bg-white shadow-xs transition-[border-color,box-shadow]";
const focus =
  "focus-visible:border-olive-700 focus-visible:ring-3 focus-visible:ring-olive-700/20 focus-visible:outline-none";
const invalid = "aria-invalid:border-danger aria-invalid:ring-danger/20";
const control = `block min-h-12 w-full rounded-xl px-3.5 py-2.5 ${surface} ${focus} ${invalid}`;

type Common = { label: string; name: string; error?: string };

/** Attributs qui relient le champ à son message d'erreur. */
const link = (name: string, error?: string) => ({
  id: `champ-${name}`,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `champ-${name}-erreur` : undefined,
});

function Field({ label, name, error, children }: Common & { children: ReactNode }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold" htmlFor={`champ-${name}`}>
        {label}
      </label>
      {children}
      <FieldError name={name} text={error} />
    </div>
  );
}

export const TextField = ({ label, error, ...props }: Common & ComponentProps<"input">) => (
  <Field label={label} name={props.name} error={error}>
    <input className={control} {...props} {...link(props.name, error)} />
  </Field>
);

export const TextArea = ({ label, error, ...props }: Common & ComponentProps<"textarea">) => (
  <Field label={label} name={props.name} error={error}>
    <textarea className={control} {...props} {...link(props.name, error)} />
  </Field>
);

export const CheckboxField = ({ label, error, ...props }: Common & ComponentProps<"input">) => (
  <div className="space-y-2">
    <label className="flex min-h-11 items-start gap-3 py-2.5 text-sm leading-6">
      <input
        className="mt-0.5 size-5 shrink-0 accent-olive-700"
        type="checkbox"
        {...props}
        {...link(props.name, error)}
      />
      {label}
    </label>
    <FieldError name={props.name} text={error} />
  </div>
);

/** Champs qui vont ensemble, sous un même titre. */
export const FieldSet = ({ legend, children }: { legend: string; children: ReactNode }) => (
  <fieldset>
    <legend className="mb-5 font-serif text-2xl leading-none">{legend}</legend>
    <div className="space-y-5">{children}</div>
  </fieldset>
);

type Choice = { value: string; title: string; details: string[]; aside: string };
type ChoiceListProps = {
  name: string;
  choices: Choice[];
  defaultValue?: string;
  error?: string;
};

/** Choix unique dont toutes les options sont visibles, dans un seul cadre. */
export const ChoiceList = ({ name, choices, defaultValue, error }: ChoiceListProps) => (
  <div className="space-y-2">
    <div className="divide-y divide-ink/10 overflow-hidden rounded-xl border border-ink/20 bg-white shadow-xs">
      {choices.map(({ value, title, details, aside }) => (
        <label
          key={value}
          className="flex cursor-pointer items-start gap-3 px-4 py-3.5 -outline-offset-2 transition-colors hover:bg-cream/60 has-checked:bg-mist has-focus-visible:outline-2 has-focus-visible:outline-olive-700"
        >
          <input
            className="mt-0.5 size-5 shrink-0 accent-olive-700 outline-none"
            type="radio"
            name={name}
            value={value}
            defaultChecked={value === defaultValue}
            aria-describedby={error ? `champ-${name}-erreur` : undefined}
            required
          />
          <span className="grow">
            <span className="flex justify-between gap-3 font-semibold">
              <span>{title}</span>
              <span className="tabular-nums">{aside}</span>
            </span>
            {details.map((detail) => (
              <span key={detail} className="mt-1 block text-sm text-muted">
                {detail}
              </span>
            ))}
          </span>
        </label>
      ))}
    </div>
    <FieldError name={name} text={error} />
  </div>
);

const FieldError = ({ name, text }: { name: string; text?: string }) =>
  text ? (
    <p className="text-sm text-danger" id={`champ-${name}-erreur`}>
      {text}
    </p>
  ) : null;

export const FormError = ({ text }: { text: string }) => (
  <p className="text-sm text-danger" role="alert">
    {text}
  </p>
);

export const FormDone = ({ text }: { text: string }) => (
  <p className="max-w-xl rounded-xl bg-mist p-5" role="status">
    {text}
  </p>
);
