import type { ComponentPropsWithRef, ElementType } from "react";

import { tv, type VariantProps } from "tailwind-variants";

const containerVariants = tv({
  base: "mx-auto w-full",
  variants: {
    size: {
      xs: "max-w-2xl",
      sm: "max-w-3xl",
      md: "max-w-5xl",
      lg: "max-w-6xl",
      xl: "max-w-7xl",
      "2xl": "max-w-384",
      full: "max-w-none",
      editorial: "max-w-296",
    },
    padding: {
      none: "px-0",
      sm: "px-4",
      md: "px-4 sm:px-6 lg:px-8",
      lg: "px-6 sm:px-8 lg:px-12",
      editorial:
        "w-[calc(100%-2.5rem)] editorial-mobile:w-[calc(100%-4rem)] editorial-desktop:w-[calc(100%-6rem)]",
    },
  },
  defaultVariants: {
    size: "editorial",
    padding: "editorial",
  },
});

interface ContainerProps
  extends ComponentPropsWithRef<"div">, VariantProps<typeof containerVariants> {
  as?: ElementType;
}

export default function Container({
  as: Component = "div",
  size,
  padding,
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Component
      {...props}
      className={containerVariants({
        size,
        padding,
        className,
      })}
    >
      {children}
    </Component>
  );
}
