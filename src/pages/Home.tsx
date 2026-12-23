import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { Container, Section, SectionHeading } from "@/components/layout";
import { Button, Icon } from "@/components/ui";
import TextLink from "@/components/ui/TextLink";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectCollage from "@/components/projects/ProjectCollage";
import Portrait from "@/components/sections/Portrait";
import Technologies from "@/components/sections/Technologies";
import SectionCTA from "@/components/sections/SectionCTA";
import { projects } from "@/constants/projects";

function Hero() {
  return (
    <Section variant="light" spacing="none" className="flex items-center pt-[76px] pb-[78px] text-center editorial-mobile:min-h-[480px] editorial-mobile:pt-[88px] editorial-mobile:pb-[94px] editorial-desktop:min-h-[510px] editorial-desktop:pt-[106px] editorial-desktop:pb-28">
      <Container className="flex max-w-[1040px] flex-col items-center">
        <h1 className="mb-[22px] text-[clamp(42px,10.8vw,75px)] max-[360px]:text-[11vw] leading-[0.99] font-bold tracking-[-0.065em] editorial-mobile:mb-[30px] editorial-mobile:text-[clamp(58px,8.15vw,117px)] editorial-mobile:tracking-[-0.075em]">
          Desenvolvedor<br />de <em className="text-editorial">software.</em>
        </h1>
        <p className="max-w-[520px] text-lg leading-[1.7] text-muted editorial-mobile:max-w-[690px] editorial-mobile:text-xl editorial-mobile:leading-[1.7]">
          Desenvolvo aplicações web e sites profissionais, unindo tecnologia, experiência visual e atenção aos detalhes para transformar ideias em soluções digitais.
        </p>
        <div className="mt-[27px] flex w-full flex-wrap justify-center gap-3 max-[421px]:max-w-[320px] max-[421px]:flex-col editorial-mobile:mt-[34px]">
          <Button as={Link} to="/projetos" rightIcon={<Icon svg={ArrowUpRightIcon} />}>Conheça meus projetos</Button>
          <Button as={Link} to="/servicos" variant="secondary" rightIcon={<Icon svg={ArrowUpRightIcon} />}>Explore meus serviços</Button>
        </div>
      </Container>
    </Section>
  );
}

export default function Home() {
  return (
    <div className="home">
      <Hero />
      <Section className="border-t border-line">
        <Container>
          <SectionHeading title="Projetos em destaque." align="left" maxWidth="full"
            description="Diferentes desafios, diferentes soluções. Conheça alguns dos projetos que representam minha atuação."
            size="editorial"
            className="mb-7 editorial-mobile:mb-11"
            action={<TextLink to="/projetos">Ver todos os projetos</TextLink>} />
          <div className="grid gap-[35px] editorial-mobile:grid-cols-2 editorial-mobile:gap-x-[34px] editorial-mobile:gap-y-[52px]">
            {projects.slice(0, 4).map(project => <ProjectCard key={project.id} project={project} />)}
          </div>
        </Container>
      </Section>
      <Section variant="light">
        <Container className="grid items-center gap-[34px] editorial-mobile:grid-cols-2 editorial-mobile:gap-[38px] editorial-desktop:gap-[72px]">
          <div className="max-w-[465px]"><Portrait /></div>
          <div>
            <h2 className="section-title mb-[18px]">Muito além<br />do <em className="text-editorial">código.</em></h2>
            <p className="mb-5 text-muted">Minha jornada na tecnologia começou em 2022, quando encontrei no desenvolvimento de software a conexão entre lógica, criatividade e experiência visual.</p>
            <p className="mb-5 text-muted">Acredito na constância, no aprendizado contínuo e na importância de construir soluções com propósito. Busco levar esses valores para cada projeto, seja desenvolvendo uma aplicação ou criando a presença digital de um negócio.</p>
            <TextLink to="/sobre">Conheça minha história</TextLink>
          </div>
        </Container>
      </Section>
      <Technologies />
      <Section variant="mist">
        <Container className="grid items-center gap-[34px] editorial-mobile:grid-cols-2 editorial-mobile:gap-[58px]">
          <div>
            <h2 className="section-title mb-[18px]">Sua presença digital também merece <em className="text-editorial">atenção aos detalhes.</em></h2>
            <p className="mb-5 text-muted">Desenvolvo sites institucionais e landing pages personalizados para empresas e profissionais que desejam apresentar seu trabalho, fortalecer sua credibilidade e facilitar o contato com seus clientes.</p>
            <p className="mb-5 text-muted">Cada projeto é pensado de acordo com a identidade, as necessidades e os objetivos do negócio.</p>
            <Button as={Link} to="/servicos" rightIcon={<Icon svg={ArrowUpRightIcon} />}>Conheça meus serviços</Button>
          </div>
          <ProjectCollage />
        </Container>
      </Section>
      <SectionCTA title="Vamos construir algo juntos?"
        description="Seja para colaborar em um time, desenvolver um novo projeto ou conversar sobre uma oportunidade, será um prazer conhecer sua ideia."
        label="Vamos conversar" to="/contato" />
    </div>
  );
}
