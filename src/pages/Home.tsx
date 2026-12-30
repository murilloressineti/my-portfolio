import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Link } from "react-router-dom";

import { projects } from "@/constants/projects";

import { revealOnScroll } from "@/components/animations/revealOnScroll";
import { Container, Section, SectionHeading } from "@/components/layout";
import { Button, Icon } from "@/components/ui";
import TextLink from "@/components/ui/TextLink";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectCollage from "@/components/projects/ProjectCollage";
import Portrait from "@/components/sections/Portrait";
import Technologies from "@/components/sections/Technologies";
import SectionCTA from "@/components/sections/SectionCTA";

function Hero() {
  return (
    <Section
      variant="light"
      spacing="none"
      className="flex items-center pt-19 pb-19.5 text-center editorial-mobile:min-h-120 editorial-mobile:pt-22 editorial-mobile:pb-23.5 editorial-desktop:min-h-127.5 editorial-desktop:pt-26.5 editorial-desktop:pb-28"
    >
      <Container className="intro-copy flex max-w-260 flex-col items-center">
        <h1 className="mb-5.5 text-[clamp(42px,10.8vw,75px)] max-[360px]:text-[11vw] leading-[0.99] font-bold tracking-[-0.065em] editorial-mobile:mb-7.5 editorial-mobile:text-[clamp(58px,8.15vw,117px)] editorial-mobile:tracking-[-0.075em]">
          <span className="headline-line">Desenvolvedor</span>{" "}
          <span className="headline-line">de <em className="text-editorial">software.</em></span>
        </h1>
        <p className="max-w-130 text-lg leading-lead text-muted editorial-mobile:max-w-172.5 editorial-mobile:text-xl editorial-mobile:leading-lead">
          Desenvolvo aplicações web e sites profissionais, unindo tecnologia,
          experiência visual e atenção aos detalhes para transformar ideias em
          soluções digitais.
        </p>
        <div className="mt-6.75 flex w-full flex-wrap justify-center gap-3 max-[421px]:max-w-80 max-[421px]:flex-col editorial-mobile:mt-8.5">
          <Button
            as={Link}
            to="/projetos"
            rightIcon={<Icon svg={ArrowUpRightIcon} />}
          >
            Conheça meus projetos
          </Button>
          <Button
            as={Link}
            to="/servicos"
            variant="secondary"
            rightIcon={<Icon svg={ArrowUpRightIcon} />}
          >
            Explore meus serviços
          </Button>
        </div>
      </Container>
    </Section>
  );
}

export default function Home() {
  return (
    <div className="page-entry">
      <Hero />
      <Section className="border-t border-line">
        <Container>
          <SectionHeading
            title="Projetos em destaque."
            align="left"
            maxWidth="full"
            description="Diferentes desafios, diferentes soluções. Conheça alguns dos projetos que representam minha atuação."
            size="editorial"
            className="mb-7 editorial-mobile:mb-11"
            action={<TextLink to="/projetos">Ver todos os projetos</TextLink>}
          />
          <div className="grid gap-8.75 editorial-mobile:grid-cols-2 editorial-mobile:gap-x-8.5 editorial-mobile:gap-y-13">
            {projects.slice(0, 4).map((project) => (
              <ProjectCard coverComposition="expanded" key={project.id} project={project} />
            ))}
          </div>
        </Container>
      </Section>
      <Section variant="light">
        <Container className="grid items-center gap-8.5 editorial-mobile:grid-cols-2 editorial-mobile:gap-9.5 editorial-desktop:gap-18">
          <div className="max-w-116.25">
            <Portrait />
          </div>
          <div>
            <h2 {...revealOnScroll("heading")} className="section-title mb-4.5">
              Por trás do
              <br />
              <em className="text-editorial">código.</em>
            </h2>
            <p className="mb-5 text-muted">
              Minha jornada na tecnologia começou em 2022, quando encontrei no
              desenvolvimento de software a conexão entre lógica, criatividade e
              experiência visual.
            </p>
            <p className="mb-5 text-muted">
              Acredito na constância, no aprendizado contínuo e na importância
              de construir soluções com propósito. Busco levar esses valores
              para cada projeto, seja desenvolvendo uma aplicação ou criando a
              presença digital de um negócio.
            </p>
            <TextLink to="/sobre">Conheça minha história</TextLink>
          </div>
        </Container>
      </Section>
      <Technologies />
      <Section variant="mist">
        <Container className="grid items-center gap-8.5 editorial-mobile:grid-cols-2 editorial-mobile:gap-14.5">
          <div>
            <h2 {...revealOnScroll("heading")} className="section-title mb-4.5">
              Sua presença digital também merece{" "}
              <em className="text-editorial">atenção aos detalhes.</em>
            </h2>
            <p className="mb-5 text-muted">
              Desenvolvo sites institucionais e landing pages personalizados
              para empresas e profissionais que desejam apresentar seu trabalho,
              fortalecer sua credibilidade e facilitar o contato com seus
              clientes.
            </p>
            <p className="mb-5 text-muted">
              Cada projeto é pensado de acordo com a identidade, as necessidades
              e os objetivos do negócio.
            </p>
            <Button
              as={Link}
              to="/servicos"
              rightIcon={<Icon svg={ArrowUpRightIcon} />}
            >
              Conheça meus serviços
            </Button>
          </div>
          <ProjectCollage coverComposition="expanded" />
        </Container>
      </Section>
      <SectionCTA
        title="Vamos construir algo juntos?"
        description="Seja para colaborar em um time, desenvolver um novo projeto ou conversar sobre uma oportunidade, será um prazer conhecer sua ideia."
        label="Vamos conversar"
        to="/contato"
      />
    </div>
  );
}
