import { Link } from "react-router-dom";
import logoUrl from "@/assets/logo/logo-full.svg";
import Logo from "@/assets/logo/logo-full.svg?react";

export default function Brand({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link to="/" aria-label="Murillo Ressineti — Início"
      className="flex min-h-11 w-[184px] max-w-full items-center editorial-mobile:w-[185px] editorial-desktop:w-[218px]">
      {inverted ? (
        <Logo aria-hidden="true" className="h-auto w-full [&_[fill='#1F1F1D']]:fill-paper" />
      ) : (
        <img src={logoUrl} width={265} height={40} alt="" className="h-auto w-full" />
      )}
    </Link>
  );
}
