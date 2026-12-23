import { tv, type VariantProps } from "tailwind-variants";

export const fieldVariants = tv({
  base: [
    "w-full min-w-0 border rounded-input outline-none",
    "font-sans text-text-primary",
    "placeholder:text-text-muted",
    "caret-brand-primary",
    "transition-colors duration-200",
    "focus-visible:ring-2 focus-visible:ring-border-focus/20",
    "disabled:cursor-not-allowed disabled:opacity-50",
  ],
  variants: {
    variant: {
      default: "bg-transparent border-border-default",
      filled: "bg-bg-light border-transparent",
      outline: "bg-transparent border-border-strong",
    },
    size: {
      sm: "px-3 text-sm",
      md: "px-4 text-base",
      lg: "px-5 text-base",
    },
    multiline: {
      true: "h-auto min-h-24 py-3",
      false: "",
    },
    invalid: {
      true: [
        "border-feedback-danger",
        "caret-feedback-danger",
        "focus-visible:border-feedback-danger",
        "focus-visible:ring-feedback-danger/20",
      ],
      false: "focus-visible:border-border-focus",
    },
    hasLeftIcon: {
      true: "pl-11",
    },
    hasRightIcon: {
      true: "pr-11",
    },
  },
  compoundVariants: [
    {
      size: "sm",
      multiline: false,
      class: "h-9",
    },
    {
      size: "md",
      multiline: false,
      class: "h-11",
    },
    {
      size: "lg",
      multiline: false,
      class: "h-13",
    },
  ],
  defaultVariants: {
    variant: "default",
    size: "md",
    multiline: false,
    invalid: false,
    hasLeftIcon: false,
    hasRightIcon: false,
  },
});

export type FieldVariantProps = Omit<
  VariantProps<typeof fieldVariants>,
  "multiline" | "invalid" | "hasLeftIcon" | "hasRightIcon"
>;
