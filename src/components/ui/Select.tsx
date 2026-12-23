import type { ComponentPropsWithRef, ReactNode } from "react";

import { CaretDownIcon } from "@phosphor-icons/react";

import Icon from "./Icon";
import FormField, { type FormFieldProps } from "./FormField";
import { fieldVariants, type FieldVariantProps } from "./fieldVariants";

interface SelectProps
  extends
    Omit<ComponentPropsWithRef<"select">, "size">,
    FieldVariantProps,
    FormFieldProps {
  leftIcon?: ReactNode;
}

export default function Select({
  variant,
  size,
  label,
  error,
  helperText,
  leftIcon,
  containerClassName,
  id,
  className,
  children,
  required,
  disabled,
  multiple,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: SelectProps) {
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
          {leftIcon && !multiple && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-text-muted"
            >
              {leftIcon}
            </div>
          )}

          <select
            {...props}
            {...fieldProps}
            disabled={disabled}
            multiple={multiple}
            className={fieldVariants({
              variant,
              size,
              invalid,
              multiline: Boolean(multiple),
              hasLeftIcon: Boolean(leftIcon) && !multiple,
              hasRightIcon: !multiple,
              className: [
                multiple ? "min-h-28" : "appearance-none cursor-pointer",
                className,
              ]
                .filter(Boolean)
                .join(" "),
            })}
          >
            {children}
          </select>

          {!multiple && (
            <Icon
              svg={CaretDownIcon}
              size="sm"
              color="muted"
              className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 ${
                disabled ? "opacity-50" : ""
              }`}
            />
          )}
        </div>
      )}
    </FormField>
  );
}
