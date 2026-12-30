import { useEffect, useRef, useState } from "react";

import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { ListIcon } from "@phosphor-icons/react/dist/csr/List";
import { Link, NavLink, useLocation } from "react-router-dom";

import { navigation } from "@/constants/site";

import { Button, Icon } from "@/components/ui";

import Brand from "./Brand";
import Container from "./Container";

export default function Header() {
  const location = useLocation();
  const [openAt, setOpenAt] = useState<typeof location | null>(null);
  const open = openAt === location;
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 860px)");
    function closeMenu() {
      setOpenAt(null);
    }
    function closeOutside(event: Event) {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      ) {
        setOpenAt(null);
      }
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenAt(null);
        toggle.current?.focus();
      }
    }
    desktop.addEventListener("change", closeMenu);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", closeMenu);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header
      ref={header}
      className="relative z-10 border-b border-line bg-paper"
    >
      <Container className="flex h-17.5 items-center justify-between gap-3 editorial-mobile:h-22">
        <Brand />
        <button
          ref={toggle}
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-controls="site-nav"
          aria-expanded={open}
          onClick={() => setOpenAt(open ? null : location)}
          className="flex min-h-11 items-center gap-1 rounded-[5px] border border-line px-3 font-bold min-[860px]:hidden"
        >
          <Icon svg={ListIcon} />
        </button>
        <nav
          id="site-nav"
          aria-label="Navegação principal"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col items-start gap-2 border-b border-line bg-paper px-5 py-4.5 text-sm leading-copy font-bold min-[860px]:static min-[860px]:flex min-[860px]:flex-row min-[860px]:gap-4.5 min-[860px]:border-0 min-[860px]:p-0 editorial-desktop:gap-7`}
        >
          {navigation.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setOpenAt(null)}
              className="flex min-h-11 items-center border-b-2 border-transparent text-muted transition-colors hover:text-ink aria-[current=page]:border-brand-primary aria-[current=page]:text-ink motion-reduce:transition-none"
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <Button
          as={Link}
          to="/contato"
          variant="secondary"
          rightIcon={<Icon svg={ArrowUpRightIcon} />}
          className="hidden px-3 text-[13px] min-[860px]:inline-flex editorial-desktop:px-5 editorial-desktop:text-sm"
        >
          Vamos conversar
        </Button>
      </Container>
    </header>
  );
}
