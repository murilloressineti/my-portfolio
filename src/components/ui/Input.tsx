import type { ComponentPropsWithRef, ReactNode } from "react";

import FormField, { type FormFieldProps } from "./FormField";
import { fieldVariants, type FieldVariantProps } from "./fieldVariants";

interface InputProps
  extends
    Omit<ComponentPropsWithRef<"input">, "size">,
    FieldVariantProps,
    FormFieldProps {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export default function Input({
  variant,
  size,
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  containerClassName,
  id,
  className,
  required,
  disabled,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: InputProps) {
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
        <div className="relative">
          {leftIcon && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-text-muted"
            >
              {leftIcon}
            </div>
          )}

          <input
            {...props}
            {...fieldProps}
            disabled={disabled}
            className={fieldVariants({
              variant,
              size,
              invalid,
              hasLeftIcon: Boolean(leftIcon),
              hasRightIcon: Boolean(rightIcon),
              className: ["read-only:cursor-default", className]
                .filter(Boolean)
                .join(" "),
            })}
          />

          {rightIcon && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-text-muted"
            >
              {rightIcon}
            </div>
          )}
        </div>
      )}
    </FormField>
  );
}
