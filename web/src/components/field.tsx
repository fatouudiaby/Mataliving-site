import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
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

type Common = { label: string; name: string; error?: string };
type Props =
  | (Common & { multiline?: false } & InputHTMLAttributes<HTMLInputElement>)
  | (Common & { multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>);

export function Field({ label, error, ...props }: Props) {
  const id = `champ-${props.name}`;
  const aria = {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-erreur` : undefined,
  };
  let control;
  if (props.multiline) {
    const { multiline: _, ...rest } = props;
    void _;
    control = <textarea {...rest} {...aria} />;
  } else {
    const { multiline: _, ...rest } = props;
    void _;
    control = <input {...rest} {...aria} />;
  }
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      {control}
      <FieldError id={`${id}-erreur`} text={error} />
    </div>
  );
}

export const FieldError = ({ id, text }: { id: string; text?: string }) =>
  text ? (
    <p className="err" id={id}>
      {text}
    </p>
  ) : null;
