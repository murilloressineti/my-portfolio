import type { ComponentPropsWithRef } from "react";

import FormField, { type FormFieldProps } from "./FormField";
import { fieldVariants, type FieldVariantProps } from "./fieldVariants";

interface TextareaProps
  extends ComponentPropsWithRef<"textarea">, FieldVariantProps, FormFieldProps {
  resize?: "none" | "vertical" | "horizontal" | "both";
}

const resizeClasses = {
  none: "resize-none",
  vertical: "resize-y",
  horizontal: "resize-x",
  both: "resize",
};

export default function Textarea({
  variant,
  size,
  label,
  error,
  helperText,
  containerClassName,
  resize = "vertical",
  rows = 4,
  id,
  className,
  required,
  disabled,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: TextareaProps) {
  return (
    <FormField
      id={id}
      label={label}
      error={error}
      helperText={helperText}
      required={required}
      containerClassName={containerClassName}
      aria-describedby={ariaDescribedBy}
      aria-invalid={ariaInvalid}
    >
      {({ invalid, ...fieldProps }) => (
        <textarea
          {...props}
          {...fieldProps}
          rows={rows}
          disabled={disabled}
          className={fieldVariants({
            variant,
            size,
            invalid,
            multiline: true,
            className: [
              resizeClasses[resize],
              "read-only:cursor-default",
              className,
            ]
              .filter(Boolean)
              .join(" "),
          })}
        />
      )}
    </FormField>
  );
}
