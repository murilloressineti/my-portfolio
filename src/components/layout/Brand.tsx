import type { MouseEventHandler } from "react";

import { Link } from "react-router-dom";

import originalLogo from "@/assets/logo/logo-full.svg";
import whiteLogo from "@/assets/logo/logo-full-white.svg";

const logos = {
  original: originalLogo,
  white: whiteLogo,
};

interface BrandProps {
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  variant?: keyof typeof logos;
}

export default function Brand({ variant = "original", onClick }: BrandProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Murillo Ressineti — Início"
      className="flex min-h-11 w-46 max-w-full items-center editorial-mobile:w-46.25 editorial-desktop:w-54.5"
    >
      <img
        src={logos[variant]}
        width={265}
        height={40}
        alt=""
        className="h-auto w-full"
      />
    </Link>
  );
}
