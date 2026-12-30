import React from "react";

import { tv, type VariantProps } from "tailwind-variants";

const textVariants = tv({
  variants: {
    size: {
      xs: "text-xs",
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
      xl: "text-xl",
      "2xl": "text-2xl",
      "3xl": "text-3xl",
      "4xl": "text-4xl",
      "5xl": "text-5xl",
      "6xl": "text-6xl",
      "7xl": "text-7xl",
      "8xl": "text-8xl",
      "9xl": "text-9xl",
    },
    textColor: {
      primary: "text-text-primary",
      secondary: "text-text-secondary",
      muted: "text-text-muted",
      inverted: "text-text-inverted",
      brand: "text-text-brand",
      success: "text-feedback-success",
      warning: "text-feedback-warning",
      danger: "text-feedback-danger",
      info: "text-feedback-info",
    },
    weight: {
      thin: "font-thin",
      extraLight: "font-extralight",
      light: "font-light",
      regular: "font-normal",
      medium: "font-medium",
      semiBold: "font-semibold",
      bold: "font-bold",
      extraBold: "font-extrabold",
      black: "font-black",
    },
    font: {
      sans: "font-sans",
      heading: "font-heading",
    },
    align: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
      justify: "text-justify",
    },
  },
  defaultVariants: {
    size: "md",
    textColor: "primary",
    weight: "regular",
    font: "sans",
  },
});

interface TextProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof textVariants> {
  as?: React.ElementType;
  htmlFor?: string;
}

export default function Text({
  as: Component = "p",
  size,
  textColor,
  weight,
  font,
  align,
  className,
  children,
  ...props
}: TextProps) {
  return (
    <Component
      className={textVariants({
        size,
        textColor,
        weight,
        font,
        align,
        className,
      })}
      {...props}
    >
      {children}
    </Component>
  );
}
