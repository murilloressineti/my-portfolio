import { useId, type ComponentPropsWithRef, type ReactNode } from "react";

import { tv, type VariantProps } from "tailwind-variants";

import Text from "./Text";

const checkboxVariants = tv({
  base: [
    "shrink-0 cursor-pointer rounded-sm",
    "accent-brand-primary",
    "focus-visible:outline-2 focus-visible:outline-offset-2",
    "focus-visible:outline-border-focus",
    "disabled:cursor-not-allowed disabled:opacity-50",
  ],
  variants: {
    size: {
      sm: "size-4",
      md: "size-5",
      lg: "size-6",
    },
    invalid: {
      true: [
        "accent-feedback-danger",
        "focus-visible:outline-feedback-danger",
      ],
    },
  },
  defaultVariants: {
    size: "md",
    invalid: false,
  },
});

interface CheckboxProps
  extends
    Omit<ComponentPropsWithRef<"input">, "type" | "size">,
    Omit<VariantProps<typeof checkboxVariants>, "invalid"> {
  label?: ReactNode;
  error?: string;
  helperText?: string;
  containerClassName?: string;
}

export default function Checkbox({
  size,
  label,
  error,
  helperText,
  containerClassName,
  id,
  className,
  required,
  disabled,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;

  const errorId = `${checkboxId}-error`;
  const helperId = `${checkboxId}-helper`;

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
      <div className="flex items-start gap-2.5">
        <input
          {...props}
          id={checkboxId}
          type="checkbox"
          required={required}
          disabled={disabled}
          aria-invalid={hasError ? true : ariaInvalid}
          aria-describedby={describedBy}
          className={checkboxVariants({
            size,
            invalid: isInvalid,
            className: ["mt-0.5", className].filter(Boolean).join(" "),
          })}
        />

        {label && (
          <Text
            as="label"
            htmlFor={checkboxId}
            size="sm"
            textColor={isInvalid ? "danger" : "primary"}
            className={
              disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
            }
          >
            {label}

            {required && (
              <span aria-hidden="true" className="ml-1 text-feedback-danger">
                *
              </span>
            )}
          </Text>
        )}
      </div>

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
