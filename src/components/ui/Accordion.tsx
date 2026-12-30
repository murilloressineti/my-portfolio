import type { ComponentPropsWithRef, ReactNode } from "react";

import { MinusIcon } from "@phosphor-icons/react/dist/csr/Minus";
import { PlusIcon } from "@phosphor-icons/react/dist/csr/Plus";
import { tv, type VariantProps } from "tailwind-variants";

import Icon from "./Icon";

const accordionVariants = tv({
  slots: {
    root: "faq-item group min-w-0",
    trigger: [
      "flex w-full cursor-pointer list-none items-center",
      "justify-between gap-4 text-left",
      "font-sans font-semibold text-text-primary",
      "transition-colors duration-200",
      "hover:text-text-brand",
      "focus-visible:outline-2 focus-visible:outline-offset-2",
      "focus-visible:outline-border-focus",
      "[&::-webkit-details-marker]:hidden",
    ],
    content: ["font-sans text-text-secondary", "leading-relaxed"],
    icon: "shrink-0 text-action",
  },
  variants: {
    variant: {
      default: {
        root: "border-b border-border-default",
      },
      outline: {
        root: "rounded-card border border-border-default",
      },
      filled: {
        root: "rounded-card bg-bg-light",
      },
      ghost: {
        root: "bg-transparent",
      },
    },
    size: {
      sm: {
        trigger: "p-3 text-sm",
        content: "px-3 pb-3 text-sm",
      },
      md: {
        trigger: "p-4 text-base",
        content: "px-4 pb-4 text-sm",
      },
      lg: {
        trigger: "p-6 text-lg",
        content: "px-6 pb-6 text-base",
      },
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});

interface AccordionProps
  extends
    Omit<ComponentPropsWithRef<"details">, "title">,
    VariantProps<typeof accordionVariants> {
  title: ReactNode;
  triggerClassName?: string;
  contentClassName?: string;
  iconClassName?: string;
}

export default function Accordion({
  title,
  variant,
  size,
  className,
  triggerClassName,
  contentClassName,
  iconClassName,
  children,
  ...props
}: AccordionProps) {
  const { root, trigger, content, icon } = accordionVariants({
    variant,
    size,
  });

  return (
    <details {...props} className={root({ className })}>
      <summary
        className={trigger({
          className: triggerClassName,
        })}
      >
        <span>{title}</span>

        <Icon
          svg={PlusIcon}
          className={icon({ class: [iconClassName, "group-open:hidden"] })}
        />
        <Icon
          svg={MinusIcon}
          className={icon({ class: [iconClassName, "hidden group-open:block"] })}
        />
      </summary>

      <div
        className={content({
          className: contentClassName,
        })}
      >
        {children}
      </div>
    </details>
  );
}
