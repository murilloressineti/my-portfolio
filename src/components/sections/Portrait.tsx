import { imageMetadata } from "@/constants/image-metadata";

import { revealOnScroll } from "@/components/animations/revealOnScroll";
import { Profile } from "@/assets/images/background";

interface PortraitProps {
  variant?: "home" | "about" | "contact";
}

export default function Portrait({ variant = "home" }: PortraitProps) {
  const sizes =
    variant === "home"
      ? "(max-width: 510px) 90vw, 465px"
      : "(max-width: 760px) calc(100vw - 53px), (max-width: 1279px) 43vw, 536px";

  return (
    <figure
      {...revealOnScroll("portrait")}
      data-variant={variant}
      className="relative pt-4 pr-3.25 before:absolute before:top-0 before:right-0 before:h-[82%] before:w-[84%] before:border-t before:border-r before:border-brand-primary data-[variant=about]:pt-3 data-[variant=contact]:pt-4.5 editorial-mobile:pr-5"
    >
      <div className="relative aspect-[345/374] overflow-hidden rounded bg-warm">
        <img
          src={Profile}
          {...imageMetadata[Profile]}
          loading={variant === "about" ? "eager" : "lazy"}
          fetchPriority={variant === "about" ? "high" : undefined}
          decoding="async"
          sizes={sizes}
          className={
            variant === "home"
              ? "h-full w-full scale-112 object-cover object-[center_39%]"
              : "h-full w-full object-cover object-[center_43%]"
          }
          alt="Murillo Ressineti trabalhando em seu notebook"
        />
      </div>
      {variant !== "contact" && (
        <figcaption className="mt-3 flex justify-between gap-2.5 text-xs leading-copy text-muted">
          <span>Murillo Ressineti</span>
          <span>Desenvolvedor de software</span>
        </figcaption>
      )}
    </figure>
  );
}
