import type { ComponentPropsWithRef, ReactNode } from "react";

import { SpinnerIcon } from "@phosphor-icons/react/dist/csr/Spinner";
import { Link, type LinkProps } from "react-router-dom";
import { tv, type VariantProps } from "tailwind-variants";

import { externalLinkProps } from "@/lib/externalLink";

import Icon from "./Icon";

const buttonVariants = tv({
  base: [
    "action-button group inline-flex shrink-0 items-center justify-center",
    "gap-3.5 rounded-button cursor-pointer",
    "font-sans font-bold leading-tight",
    "transition-[background-color,border-color,color,translate] duration-200",
    "motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none",
    "focus-visible:outline-3 focus-visible:outline-offset-5",
    "focus-visible:outline-border-focus",
    "disabled:cursor-not-allowed disabled:opacity-50",
  ],
  variants: {
    variant: {
      default: [
        "border border-action bg-action text-text-inverted",
        "hover:border-brand-primary-hover hover:bg-brand-primary-hover",
      ],
      secondary: [
        "border border-ink bg-transparent text-ink",
        "hover:bg-ink hover:text-text-inverted",
      ],
      outline: [
        "border border-line bg-transparent text-ink",
        "hover:border-ink hover:bg-ink hover:text-text-inverted",
      ],
      ghost: ["bg-transparent text-text-brand", "hover:bg-brand-primary/10"],
      danger: [
        "bg-feedback-danger text-text-inverted",
        "hover:bg-feedback-danger/90",
      ],
      link: [
        "bg-transparent text-text-brand",
        "underline decoration-brand-primary/50 underline-offset-4",
        "hover:text-text-brand-hover",
      ],
    },
    size: {
      xs: "h-8 px-3 text-xs",
      sm: "h-9 px-4 text-sm",
      md: "min-h-12.5 px-5 py-3 text-sm",
      lg: "h-13 px-6 text-base",
      xl: "h-15 px-8 text-lg",
    },
    fullWidth: {
      true: "w-full",
    },
    iconOnly: {
      true: "p-0",
    },
  },
  compoundVariants: [
    {
      iconOnly: true,
      size: "xs",
      class: "size-8",
    },
    {
      iconOnly: true,
      size: "sm",
      class: "size-9",
    },
    {
      iconOnly: true,
      size: "md",
      class: "size-12.5",
    },
    {
      iconOnly: true,
      size: "lg",
      class: "size-13",
    },
    {
      iconOnly: true,
      size: "xl",
      class: "size-15",
    },
  ],
  defaultVariants: {
    variant: "default",
    size: "md",
    fullWidth: false,
    iconOnly: false,
  },
});

type BaseButtonProps = VariantProps<typeof buttonVariants> & {
  children?: ReactNode;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
};

type NativeButtonProps = BaseButtonProps &
  Omit<ComponentPropsWithRef<"button">, keyof BaseButtonProps> & {
    as?: "button";
    loading?: boolean;
  };

type AnchorButtonProps = BaseButtonProps &
  Omit<ComponentPropsWithRef<"a">, keyof BaseButtonProps> & {
    as: "a";
    href: string;
    loading?: never;
    disabled?: never;
  };

type RouterButtonProps = BaseButtonProps &
  Omit<LinkProps, keyof BaseButtonProps> & {
    as: typeof Link;
    loading?: never;
    disabled?: never;
  };

type ButtonProps = NativeButtonProps | AnchorButtonProps | RouterButtonProps;

function isRouterButton(props: ButtonProps): props is RouterButtonProps {
  return props.as === Link;
}

export default function Button(props: ButtonProps) {
  if (isRouterButton(props)) {
    const {
      as: Component,
      variant,
      size,
      fullWidth,
      iconOnly,
      leftIcon,
      rightIcon,
      className,
      children,
      ...linkProps
    } = props;

    return (
      <Component
        {...linkProps}
        {...(typeof linkProps.to === "string"
          ? externalLinkProps(linkProps.to, linkProps.download)
          : {})}
        className={buttonVariants({ variant, size, fullWidth, iconOnly, className })}
      >
        {leftIcon}
        {children}
        {rightIcon}
      </Component>
    );
  }

  if (props.as === "a") {
    const {
      as: Component,
      variant,
      size,
      fullWidth,
      iconOnly,
      leftIcon,
      rightIcon,
      className,
      children,
      ...anchorProps
    } = props;

    return (
      <Component
        {...anchorProps}
        {...externalLinkProps(anchorProps.href, anchorProps.download)}
        className={buttonVariants({
          variant,
          size,
          fullWidth,
          iconOnly,
          className,
        })}
      >
        {leftIcon}
        {children}
        {rightIcon}
      </Component>
    );
  }

  const {
    as: Component = "button",
    type = "button",
    variant,
    size,
    fullWidth,
    iconOnly,
    loading = false,
    disabled,
    leftIcon,
    rightIcon,
    className,
    children,
    ...buttonProps
  } = props;

  return (
    <Component
      {...buttonProps}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonVariants({
        variant,
        size,
        fullWidth,
        iconOnly,
        className,
      })}
    >
      {loading ? <Icon svg={SpinnerIcon} animate="spin" /> : leftIcon}

      {!(loading && iconOnly) && children}

      {!loading && rightIcon}
    </Component>
  );
}
