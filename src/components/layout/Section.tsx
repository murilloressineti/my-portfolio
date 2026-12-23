
import type { ComponentPropsWithRef, ElementType } from "react";

import { tv, type VariantProps } from "tailwind-variants";

const sectionVariants = tv({
  base: "relative w-full",
  variants: {
    variant: {
      default: "bg-bg-default text-text-primary",
      light: "bg-bg-light text-text-primary",
      mist: "bg-mist text-text-primary",
      dark: "bg-bg-dark text-text-inverted",
      brand: "bg-bg-brand text-text-inverted",
      transparent: "bg-transparent",
    },
    spacing: {
      none: "py-0",
      xs: "py-6 md:py-8",
      sm: "py-8 md:py-12",
      md: "py-12 md:py-16 lg:py-20",
      lg: "py-16 md:py-20 lg:py-24",
      xl: "py-20 md:py-28 lg:py-32",
      editorial: "py-14 editorial-mobile:py-section",
    },
  },
  defaultVariants: {
    variant: "default",
    spacing: "editorial",
  },
});

interface SectionProps
  extends
    ComponentPropsWithRef<"section">,
    VariantProps<typeof sectionVariants> {
  as?: ElementType;
}

export default function Section({
  as: Component = "section",
  variant,
  spacing,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <Component
      {...props}
      className={sectionVariants({
        variant,
        spacing,
        className,
      })}
    >
      {children}
    </Component>
  );
}
