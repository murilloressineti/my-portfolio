import { useId, type AriaAttributes, type ReactNode } from "react";

import Text from "./Text";

export interface FormFieldProps {
  id?: string;
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  containerClassName?: string;
  "aria-describedby"?: AriaAttributes["aria-describedby"];
  "aria-invalid"?: AriaAttributes["aria-invalid"];
}

interface FormFieldControlProps {
  id: string;
  invalid: boolean;
  required?: boolean;
  "aria-invalid"?: AriaAttributes["aria-invalid"];
  "aria-describedby"?: AriaAttributes["aria-describedby"];
}

interface FormFieldComponentProps extends FormFieldProps {
  children: (field: FormFieldControlProps) => ReactNode;
}

export default function FormField({
  id,
  label,
  error,
  helperText,
  required,
  containerClassName,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  children,
}: FormFieldComponentProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  const errorId = `${fieldId}-error`;
  const helperId = `${fieldId}-helper`;

  const hasError = Boolean(error);

  const isInvalid =
    hasError ||
    ariaInvalid === true ||
    ariaInvalid === "true" ||
    ariaInvalid === "grammar" ||
    ariaInvalid === "spelling";

  const describedBy =
    [ariaDescribedBy, helperText && helperId, hasError && errorId]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={`flex flex-col gap-1.5 ${containerClassName ?? ""}`}>
      {label && (
        <Text
          as="label"
          htmlFor={fieldId}
          size="sm"
          weight="medium"
          textColor={isInvalid ? "danger" : "primary"}
        >
          {label}

          {required && (
            <span aria-hidden="true" className="ml-1 text-feedback-danger">
              *
            </span>
          )}
        </Text>
      )}

      {children({
        id: fieldId,
        invalid: isInvalid,
        required,
        "aria-invalid": hasError ? true : ariaInvalid,
        "aria-describedby": describedBy,
      })}

      {helperText && (
        <Text id={helperId} size="xs" textColor="secondary">
          {helperText}
        </Text>
      )}

      {error && (
        <Text id={errorId} size="xs" textColor="danger" role="alert">
          {error}
        </Text>
      )}
    </div>
  );
}
