import type { ComponentPropsWithRef, ElementType } from "react";

import { tv, type VariantProps } from "tailwind-variants";

const cardVariants = tv({
  base: ["min-w-0 rounded-card", "transition-colors duration-200"],
  variants: {
    variant: {
      default: "bg-bg-default border border-border-default",
      outline: "bg-transparent border border-border-strong",
      elevated: "bg-bg-default shadow-card",
      filled: "bg-bg-light",
      ghost: "bg-transparent",
      brand: "bg-bg-brand text-text-inverted",
    },
    padding: {
      none: "p-0",
      xs: "p-3",
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
      xl: "p-10",
    },
    hover: {
      none: "",
      border: "hover:border-brand-primary",
      shadow: "transition-shadow hover:shadow-lg",
      lift: [
        "transition-[transform,box-shadow]",
        "motion-safe:hover:-translate-y-1",
        "hover:shadow-lg",
      ],
    },
    fullHeight: {
      true: "h-full",
    },
  },
  defaultVariants: {
    variant: "default",
    padding: "md",
    hover: "none",
    fullHeight: false,
  },
});

interface CardProps
  extends ComponentPropsWithRef<"div">, VariantProps<typeof cardVariants> {
  as?: ElementType;
}

export default function Card({
  as: Component = "div",
  variant,
  padding,
  hover,
  fullHeight,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <Component
      {...props}
      className={cardVariants({
        variant,
        padding,
        hover,
        fullHeight,
        className,
      })}
    >
      {children}
    </Component>
  );
}
