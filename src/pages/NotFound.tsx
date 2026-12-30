import { ArrowLeftIcon } from "@phosphor-icons/react/dist/csr/ArrowLeft";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { Link } from "react-router-dom";

import { Container, Section } from "@/components/layout";
import { Button, Icon } from "@/components/ui";

export default function NotFound() {
  return (
    <Section
      variant="light"
      spacing="none"
      className="grid min-h-[calc(100svh-4.375rem)] place-items-center py-section editorial-mobile:min-h-[calc(100svh-5.5rem)]"
      aria-labelledby="not-found-title"
    >
      <Container className="page-entry intro-copy flex flex-col items-center text-center">
        <p className="mb-5 text-xs font-bold tracking-widest text-brand-primary editorial-mobile:mb-6">
          ERRO 404
        </p>
        <h1
          id="not-found-title"
          className="mb-5 text-balance text-[clamp(38px,6.1vw,88px)] leading-heading font-bold tracking-editorial text-text-primary editorial-mobile:mb-6"
        >
          <span className="headline-line">Ops, parece que você</span>{" "}
          <em className="headline-line font-serif font-normal text-brand-primary italic">
            se perdeu no caminho.
          </em>
        </h1>
        <p className="max-w-125 text-pretty text-lg leading-lead text-text-secondary">
          <span className="block">A página que você procura não está disponível.</span>{" "}
          <span className="block">Que tal voltar ao início ou conhecer meus projetos?</span>
        </p>
        <div className="mt-7.5 flex w-full max-w-80 flex-col justify-center gap-3 min-[480px]:max-w-none min-[480px]:flex-row min-[480px]:flex-wrap">
          <Button as={Link} to="/" leftIcon={<Icon svg={ArrowLeftIcon} />}>
            Voltar ao início
          </Button>
          <Button
            as={Link}
            to="/projetos"
            variant="secondary"
            rightIcon={<Icon svg={ArrowUpRightIcon} />}
          >
            Explorar projetos
          </Button>
        </div>
      </Container>
    </Section>
  );
}
