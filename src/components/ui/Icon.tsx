import type { ComponentType, SVGProps } from "react";

import type { Icon as PhosphorIcon, IconWeight } from "@phosphor-icons/react/dist/lib/types";
import { tv, type VariantProps } from "tailwind-variants";

const iconVariants = tv({
  base: "shrink-0",
  variants: {
    size: {
      xs: "size-3",
      sm: "size-4",
      md: "size-5",
      lg: "size-6",
      xl: "size-8",
      "2xl": "size-10",
      "3xl": "size-12",
      "4xl": "size-16",
    },
    color: {
      current: "text-current",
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
    fillColor: {
      none: "fill-none",
      current: "fill-current",
      primary: "fill-text-primary",
      secondary: "fill-text-secondary",
      muted: "fill-text-muted",
      inverted: "fill-text-inverted",
      brand: "fill-text-brand",
      success: "fill-feedback-success",
      warning: "fill-feedback-warning",
      danger: "fill-feedback-danger",
      info: "fill-feedback-info",
    },
    strokeColor: {
      none: "stroke-none",
      current: "stroke-current",
      primary: "stroke-text-primary",
      secondary: "stroke-text-secondary",
      muted: "stroke-text-muted",
      inverted: "stroke-text-inverted",
      brand: "stroke-text-brand",
      success: "stroke-feedback-success",
      warning: "stroke-feedback-warning",
      danger: "stroke-feedback-danger",
      info: "stroke-feedback-info",
    },
    animate: {
      none: "",
      spin: "motion-safe:animate-spin",
      pulse: "motion-safe:animate-pulse",
      bounce: "motion-safe:animate-bounce",
    },
  },
  defaultVariants: {
    size: "md",
    color: "current",
    animate: "none",
  },
});

type BaseIconProps = Omit<
  SVGProps<SVGSVGElement>,
  "color" | "size" | "weight"
> &
  VariantProps<typeof iconVariants>;

type IconProps = BaseIconProps &
  (
    | {
        svg: PhosphorIcon;
        weight?: IconWeight;
      }
    | {
        svg: ComponentType<SVGProps<SVGSVGElement>>;
        weight?: never;
      }
  );

export default function Icon({
  svg: SvgComponent,
  size,
  color,
  fillColor,
  strokeColor,
  weight,
  animate,
  className,
  ...props
}: IconProps) {
  return (
    <SvgComponent
      aria-hidden="true"
      className={iconVariants({
        size,
        color,
        fillColor,
        strokeColor,
        animate,
        className,
      })}
      {...(weight !== undefined ? { weight } : {})}
      {...props}
    />
  );
}
