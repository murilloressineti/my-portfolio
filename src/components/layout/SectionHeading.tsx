import type { ComponentPropsWithRef, ReactNode } from "react";

import { tv, type VariantProps } from "tailwind-variants";

import { revealOnScroll } from "@/components/animations/revealOnScroll";
import { Badge, Text } from "@/components/ui";

const sectionHeadingVariants = tv({
  slots: {
    root: "flex min-w-0 flex-col",
    subtitle: "",
    title: "text-balance leading-tight",
    description: "text-pretty leading-relaxed",
  },
  variants: {
    align: {
      left: {
        root: "items-start text-left",
      },
      center: {
        root: "items-center text-center",
      },
      right: {
        root: "items-end text-right",
      },
    },
    size: {
      sm: {
        root: "gap-2",
        title: "text-xl md:text-2xl",
        description: "text-sm",
      },
      md: {
        root: "gap-3",
        title: "text-2xl md:text-3xl",
        description: "text-base",
      },
      editorial: {
        root: "gap-4.5",
        title: "section-title text-[clamp(34px,4vw,60px)] leading-heading",
        description: "text-base leading-copy",
      },
      lg: {
        root: "gap-4",
        title: "text-3xl md:text-4xl lg:text-5xl",
        description: "text-base md:text-lg",
      },
      xl: {
        root: "gap-5",
        title: "text-4xl md:text-5xl lg:text-6xl",
        description: "text-lg md:text-xl",
      },
    },
    inverted: {
      true: {
        subtitle: "text-text-inverted",
        title: "text-text-inverted",
        description: "text-text-inverted/80",
      },
      false: {
        subtitle: "text-text-brand",
        title: "text-text-primary",
        description: "text-text-secondary",
      },
    },
    maxWidth: {
      sm: {
        root: "max-w-md",
      },
      md: {
        root: "max-w-xl",
      },
      lg: {
        root: "max-w-2xl",
      },
      xl: {
        root: "max-w-4xl",
      },
      full: {
        root: "max-w-none",
      },
    },
  },
  compoundVariants: [
    {
      align: "center",
      class: {
        root: "mx-auto",
      },
    },
    {
      align: "right",
      class: {
        root: "ml-auto",
      },
    },
  ],
  defaultVariants: {
    align: "center",
    size: "lg",
    inverted: false,
    maxWidth: "lg",
  },
});

interface SectionHeadingProps
  extends
    Omit<ComponentPropsWithRef<"div">, "title" | "children">,
    VariantProps<typeof sectionHeadingVariants> {
  title: ReactNode;
  subtitle?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  subtitleVariant?: "text" | "badge";
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  subtitleClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  description,
  action,
  subtitleVariant = "text",
  as = "h2",
  align,
  size,
  inverted,
  maxWidth,
  className,
  subtitleClassName,
  titleClassName,
  descriptionClassName,
  ...props
}: SectionHeadingProps) {
  const styles = sectionHeadingVariants({
    align,
    size,
    inverted,
    maxWidth,
  });

  const content = (
    <div
      {...revealOnScroll("heading")}
      {...(action ? {} : props)}
      className={styles.root({ className: action ? undefined : className })}
    >
      {subtitle &&
        (subtitleVariant === "badge" ? (
          <Badge
            variant="subtle"
            size="sm"
            className={styles.subtitle({
              className: [inverted && "bg-white/10", subtitleClassName]
                .filter(Boolean)
                .join(" "),
            })}
          >
            {subtitle}
          </Badge>
        ) : (
          <Text
            as="span"
            size="sm"
            weight="semiBold"
            textColor={inverted ? "inverted" : "brand"}
            className={styles.subtitle({
              className: ["uppercase tracking-wider", subtitleClassName]
                .filter(Boolean)
                .join(" "),
            })}
          >
            {subtitle}
          </Text>
        ))}

      <Text
        as={as}
        font="heading"
        weight="bold"
        textColor={inverted ? "inverted" : "primary"}
        className={styles.title({
          className: titleClassName,
        })}
      >
        {title}
      </Text>

      {description && (
        <Text
          textColor={inverted ? "inverted" : "secondary"}
          className={styles.description({
            className: descriptionClassName,
          })}
        >
          {description}
        </Text>
      )}
    </div>
  );

  if (!action) return content;

  return (
    <div
      {...props}
      className={[
        "flex flex-col items-start gap-7 editorial-mobile:flex-row editorial-mobile:items-end editorial-mobile:justify-between editorial-mobile:gap-12",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {content}
      <div className="shrink-0">{action}</div>
    </div>
  );
}
