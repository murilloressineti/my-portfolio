import type { ComponentPropsWithRef, ReactNode } from "react";

import { tv, type VariantProps } from "tailwind-variants";

const badgeVariants = tv({
  base: [
    "inline-flex w-fit shrink-0 items-center justify-center",
    "gap-1.5 whitespace-nowrap font-sans font-medium",
    "rounded-full",
  ],
  variants: {
    variant: {
      default: "bg-brand-primary text-text-inverted",
      secondary: "bg-brand-secondary text-text-inverted",
      subtle: "bg-brand-primary/10 text-text-brand",
      outline: "border border-brand-primary text-text-brand",
      neutral: "bg-gray-100 text-text-secondary",
      success: "bg-feedback-success/10 text-feedback-success",
      warning: "bg-feedback-warning/10 text-feedback-warning",
      danger: "bg-feedback-danger/10 text-feedback-danger",
      info: "bg-feedback-info/10 text-feedback-info",
    },
    size: {
      xs: "px-2 py-0.5 text-xs",
      sm: "px-3 py-1 text-xs",
      md: "px-3.5 py-1.5 text-sm",
      lg: "px-4 py-2 text-sm",
    },
    shape: {
      pill: "rounded-full",
      rounded: "rounded-md",
      square: "rounded-none",
    },
  },
  defaultVariants: {
    variant: "subtle",
    size: "md",
    shape: "pill",
  },
});

interface BadgeProps
  extends ComponentPropsWithRef<"span">, VariantProps<typeof badgeVariants> {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export default function Badge({
  variant,
  size,
  shape,
  leftIcon,
  rightIcon,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      {...props}
      className={badgeVariants({
        variant,
        size,
        shape,
        className,
      })}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </span>
  );
}
