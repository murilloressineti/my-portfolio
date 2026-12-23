import { ArrowLeftIcon, ArrowUpRightIcon } from "@phosphor-icons/react";
import { Link } from "react-router-dom";

import { Container, Section } from "@/components/layout";
import { Button, Icon } from "@/components/ui";

export default function NotFound() {
  return (
    <Section
      variant="light"
      spacing="none"
      className="grid min-h-screen place-items-center py-section"
      aria-labelledby="not-found-title"
    >
      <Container className="motion-safe:animate-page-in flex flex-col items-center text-center">
        <p
          aria-hidden="true"
          className="mb-8 text-[clamp(104px,22vw,264px)] leading-[0.9] font-bold tracking-[-0.09em] tabular-nums editorial-mobile:mb-12"
        >
          4<span className="text-editorial tracking-[-0.09em]">0</span>4
        </p>
        <h1 id="not-found-title" className="section-title mb-[18px]">
          <span className="sr-only">404. </span>Página não encontrada<span className="text-brand-primary">.</span>
        </h1>
        <p className="max-w-[440px] text-lg leading-[1.7] text-muted">
          Talvez o endereço tenha mudado. Você pode voltar ao início ou conhecer meus projetos.
        </p>
        <div className="mt-[30px] flex w-full max-w-[320px] flex-col justify-center gap-3 min-[480px]:max-w-none min-[480px]:flex-row min-[480px]:flex-wrap">
          <Button as={Link} to="/" leftIcon={<Icon svg={ArrowLeftIcon} />}>
            Voltar ao início
          </Button>
          <Button as={Link} to="/projetos" variant="secondary" rightIcon={<Icon svg={ArrowUpRightIcon} />}>
            Explorar projetos
          </Button>
        </div>
      </Container>
    </Section>
  );
}
