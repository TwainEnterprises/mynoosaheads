/**
 * V2Form — form primitives in the v2 language.
 *
 * MSN-3101. The v1 pages used `FormField` / `TextInput` / `TextArea` from
 * the legacy component set. The v2 module needs its own so a v2 page can
 * render a form without dragging the v1 paper palette back in.
 *
 * Semantics are unchanged from the v1 primitives and follow the same
 * contract: a real <label> bound to the control by id, optional help text
 * wired through aria-describedby, and `required` forwarded to the control
 * so the browser does the validation.
 */

import type { ReactNode } from "react";

export type V2FieldProps = {
  id: string;
  label: string;
  help?: string;
  required?: boolean;
  children: (props: {
    id: string;
    "aria-describedby"?: string;
    required?: boolean;
  }) => ReactNode;
};

export function V2Field({ id, label, help, required, children }: V2FieldProps) {
  const helpId = help ? `${id}-help` : undefined;
  return (
    <div className="v2-field">
      <label className="v2-field__label" htmlFor={id}>
        {label}
        {required ? (
          <span className="v2-field__required" aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
        {required ? <span className="sr-only"> (required)</span> : null}
      </label>
      {children({
        id,
        ...(helpId ? { "aria-describedby": helpId } : {}),
        ...(required ? { required: true } : {}),
      })}
      {help ? (
        <p className="v2-field__help" id={helpId}>
          {help}
        </p>
      ) : null}
    </div>
  );
}

export type V2TextInputProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
  "aria-describedby"?: string;
};

export function V2TextInput({
  id,
  value,
  onChange,
  type = "text",
  placeholder,
  autoComplete,
  required,
  "aria-describedby": describedBy,
}: V2TextInputProps) {
  return (
    <input
      id={id}
      name={id}
      type={type}
      className="v2-input"
      value={value}
      placeholder={placeholder}
      autoComplete={autoComplete}
      required={required}
      aria-describedby={describedBy}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

export type V2TextAreaProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
  required?: boolean;
  "aria-describedby"?: string;
};

export function V2TextArea({
  id,
  value,
  onChange,
  rows = 8,
  placeholder,
  required,
  "aria-describedby": describedBy,
}: V2TextAreaProps) {
  return (
    <textarea
      id={id}
      name={id}
      rows={rows}
      className="v2-textarea"
      value={value}
      placeholder={placeholder}
      required={required}
      aria-describedby={describedBy}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
