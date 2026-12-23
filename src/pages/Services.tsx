import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowDownIcon, ArrowUpRightIcon, BrowserIcon, ChatCircleDotsIcon,
  CheckIcon, DeviceMobileIcon, FingerprintIcon, LayoutIcon, ListChecksIcon, TargetIcon,
} from "@phosphor-icons/react";
import { Container, Section, SectionHeading } from "@/components/layout";
import ProjectCollage from "@/components/projects/ProjectCollage";
import ProjectGrid from "@/components/projects/ProjectGrid";
import SectionCTA from "@/components/sections/SectionCTA";
import { Accordion, Button, Icon } from "@/components/ui";
import TextLink from "@/components/ui/TextLink";
import { projects } from "@/constants/projects";
import { benefits, faq, plans, process, quoteUrl, solutions } from "@/constants/services";

const commercialProjects = projects.filter(project => project.category === "sites");
const solutionIcons = [BrowserIcon, TargetIcon];
const benefitIcons = [FingerprintIcon, DeviceMobileIcon, ListChecksIcon, ChatCircleDotsIcon];

function ServicesHero() {
  return (
    <Section variant="light" spacing="none" className="pt-12 pb-[62px] editorial-mobile:pt-[76px] editorial-mobile:pb-[84px]">
      <Container className="grid items-center gap-[34px] editorial-mobile:grid-cols-[1.1fr_0.9fr] editorial-mobile:gap-[38px] editorial-desktop:grid-cols-[1.27fr_0.85fr] editorial-desktop:gap-16">
        <div>
          <h1 className="mb-7 text-[clamp(52px,11.7vw,75px)] leading-[0.965] font-bold tracking-[-0.075em] editorial-mobile:text-[clamp(55px,7.3vw,104px)]">
            Seu negócio,<br />presente no <em className="text-editorial">digital.</em>
          </h1>
          <p className="max-w-[600px] text-lg leading-[1.7] text-muted editorial-mobile:text-xl editorial-mobile:leading-[1.7]">
            Desenvolvo sites institucionais e landing pages personalizados para empresas e profissionais que desejam apresentar seu trabalho, fortalecer sua credibilidade e criar novas oportunidades de contato.
          </p>
          <div className="mt-[30px] flex flex-wrap gap-3">
            <Button as="a" href={quoteUrl()} rightIcon={<Icon svg={ArrowUpRightIcon} />}>Solicitar orçamento</Button>
            <Button as={Link} to="#sites" variant="secondary" rightIcon={<Icon svg={ArrowDownIcon} />}>Conhecer projetos</Button>
          </div>
        </div>
        <ProjectCollage />
      </Container>
    </Section>
  );
}

const solutionTitle = "text-[32px] leading-[1.08] font-bold tracking-[-0.055em]";
const solutionIcon = "mb-4 grid size-12 place-items-center rounded-[5px] border border-[#d7e2f1] bg-mist text-action";

function ServiceOptions() {
  return (
    <Section className="border-t border-line">
      <Container>
        <SectionHeading title="Um site para cada objetivo." size="editorial" align="left" maxWidth="full"
          description="Cada negócio possui necessidades diferentes. O desenvolvimento começa pela compreensão daquilo que você deseja comunicar e alcançar."
          className="mb-7 editorial-mobile:mb-11" />
        <div className="grid editorial-mobile:grid-cols-2 editorial-mobile:gap-9">
          {solutions.map(({ title, description, tags }, index) => (
            <article key={title} className="border-t border-line py-7">
              <span className={solutionIcon}><Icon svg={solutionIcons[index]} className="size-[27px]" /></span>
              <h3 className={solutionTitle}>{title}</h3>
              <p className="text-muted">{description}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {tags.map(tag => (
                  <li key={tag} className="rounded border border-line px-2.5 py-[5px] text-xs leading-[1.65] text-muted">{tag}</li>
                ))}
              </ul>
            </article>
          ))}
          <article className="grid border-t border-line py-7 editorial-mobile:col-span-2 editorial-mobile:grid-cols-[1fr_1.5fr] editorial-mobile:gap-10">
            <div>
              <span className={solutionIcon}><Icon svg={LayoutIcon} className="size-[27px]" /></span>
              <h3 className={solutionTitle}>Projetos personalizados</h3>
            </div>
            <div>
              <p className="mb-5 text-muted">Desenvolvimento adaptado às necessidades de negócios que exigem uma estrutura mais abrangente ou funcionalidades específicas, com escopo definido individualmente.</p>
              <TextLink href={quoteUrl("Olá, Murillo! Gostaria de conversar sobre um projeto personalizado para meu negócio.")}>Vamos encontrar a solução ideal</TextLink>
            </div>
          </article>
        </div>
      </Container>
    </Section>
  );
}

function Approach() {
  return (
    <Section>
      <Container className="grid items-center gap-[34px] editorial-mobile:grid-cols-2 editorial-mobile:gap-[38px] editorial-desktop:gap-[72px]">
        <div>
          <h2 className="section-title mb-[18px]">Desenvolvido com cuidado. Pensado para <em className="text-editorial">o seu negócio.</em></h2>
          <p className="mb-5 text-muted">Acredito que um site profissional deve ir além da aparência. Ele precisa representar a identidade do negócio, comunicar suas informações com clareza e proporcionar uma experiência de navegação agradável.</p>
          <p className="text-muted">Conduzo cada projeto de maneira organizada, buscando compreender as necessidades do cliente e acompanhando o desenvolvimento até a publicação.</p>
        </div>
        <div className="grid editorial-mobile:grid-cols-2 editorial-mobile:gap-x-9">
          {benefits.map(({ title, description }, index) => (
            <article key={title} className="border-t border-line py-[22px]">
              <h3 className="flex items-center gap-2.5 text-[23px] leading-[1.08] font-bold tracking-[-0.035em]">
                <Icon svg={benefitIcons[index]} className="size-[23px] text-action editorial-mobile:size-[25px]" />{title}
              </h3>
              <p className="text-muted">{description}</p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function DevelopmentProcess() {
  return (
    <Section variant="mist">
      <Container className="grid gap-[34px] editorial-mobile:grid-cols-[0.85fr_1.15fr] editorial-mobile:gap-16">
        <div>
          <h2 className="section-title mb-[18px]">Da primeira conversa à <em className="text-editorial">publicação.</em></h2>
          <p className="text-muted">Um processo claro e organizado para que você saiba como seu projeto será conduzido, do início ao fim.</p>
        </div>
        <ol role="list" className="ml-2.5 border-l border-[#a3b8d3] pl-[30px]">
          {process.map(({ title, description }) => (
            <li key={title} className="relative pb-7 before:absolute before:top-1 before:-left-[39px] before:size-[17px] before:rounded-full before:border-4 before:border-mist before:bg-brand-primary before:ring-1 before:ring-brand-primary">
              <h3 className="mb-[7px] text-[23px] leading-[1.08] font-bold tracking-[-0.055em]">{title}</h3>
              <p className="text-[15px] text-muted">{description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

function Plans() {
  return (
    <Section>
      <Container>
        <SectionHeading title="Escolha a solução ideal para seu negócio." size="editorial" align="left" maxWidth="full"
          description="Diferentes possibilidades de contratação, de acordo com as necessidades e a complexidade de cada projeto."
          className="mb-7 editorial-mobile:mb-11" />
        <div className="grid gap-[18px] editorial-mobile:grid-cols-3">
          {plans.map(plan => (
            <article key={plan.title} className={plan.recommended
              ? "flex min-w-0 flex-col rounded-card border-2 border-brand-primary bg-[#f2f6fc] px-[19px] py-[22px] editorial-desktop:px-[25px] editorial-desktop:py-7"
              : "flex min-w-0 flex-col rounded-card border border-line bg-white px-5 py-[23px] editorial-desktop:px-[26px] editorial-desktop:py-[29px]"}>
              {plan.recommended && <p className="mb-3 text-xs leading-[1.65] font-bold text-action">Recomendado</p>}
              <h3 className="text-[27px] leading-[1.08] font-bold tracking-[-0.055em]">{plan.title}</h3>
              {plan.startingAt && <p className="text-sm leading-[1.65] text-muted">A partir de</p>}
              <p className="mt-2.5 mb-5 text-[44px] leading-[1.1] font-bold tracking-[-0.06em] editorial-mobile:text-[34px] editorial-desktop:text-[42px]">{plan.price}</p>
              <p className="mb-5 text-sm leading-[1.65] text-muted">{plan.description}</p>
              <ul className="mt-1.5 flex-1 space-y-2.5 border-t border-line pt-7 pb-[34px] text-sm leading-[1.65]">
                {plan.features.map(feature => (
                  <li key={feature} className="flex items-baseline gap-2">
                    <Icon svg={CheckIcon} size="sm" className="relative top-[3px] text-action" />{feature}
                  </li>
                ))}
              </ul>
              <Button as="a" href={quoteUrl(`Olá, Murillo! Gostaria de conversar sobre o plano ${plan.title}.`)}
                variant={plan.recommended ? "default" : "secondary"}
                aria-label={`${plan.action} — plano ${plan.title}`}
                fullWidth rightIcon={<Icon svg={ArrowUpRightIcon} />}>
                {plan.action}
              </Button>
            </article>
          ))}
        </div>
        <p className="mt-[26px] text-muted">
          Não sabe qual plano escolher?{" "}
          <TextLink href={quoteUrl("Olá, Murillo! Gostaria de ajuda para escolher o plano mais adequado para meu negócio.")}>Vamos conversar</TextLink>
        </p>
      </Container>
    </Section>
  );
}

function ServicesFAQ() {
  return (
    <Section variant="light">
      <Container className="grid gap-3.5 editorial-mobile:grid-cols-[0.7fr_1.3fr] editorial-mobile:gap-[66px]">
        <div>
          <h2 className="section-title mb-[18px]">Dúvidas frequentes.</h2>
          <p className="text-muted">Informações importantes para começar seu projeto com clareza.</p>
        </div>
        <div className="border-t border-line">
          {faq.map(({ title, description }) => (
            <Accordion key={title} title={title} iconClassName="size-[22px]" triggerClassName="gap-[18px] px-0 py-[21px] font-bold leading-[1.65] motion-reduce:transition-none"
              contentClassName="-mt-2 pr-[35px] pb-[21px] pl-0 text-[15px] leading-[1.65]">
              {description}
            </Accordion>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default function Services() {
  const { hash, key } = useLocation();
  const sites = useRef<HTMLElement>(null);

  useEffect(() => {
    if (hash === "#sites") {
      sites.current?.focus({ preventScroll: true });
      sites.current?.scrollIntoView();
    }
  }, [hash, key]);

  return (
    <div className="motion-safe:animate-page-in">
      <ServicesHero />
      <ServiceOptions />
      <Section id="sites" ref={sites} tabIndex={-1} variant="light">
        <Container>
          <SectionHeading title="Conheça meu trabalho." size="editorial" align="left" maxWidth="full"
            description="Alguns dos negócios que já tiveram sua presença digital desenvolvida por mim."
            action={<TextLink to="/projetos?categoria=sites">Ver projetos de sites</TextLink>}
            className="mb-7 editorial-mobile:mb-11" />
          <ProjectGrid projects={commercialProjects} />
        </Container>
      </Section>
      <Approach />
      <DevelopmentProcess />
      <Plans />
      <ServicesFAQ />
      <SectionCTA title="Vamos dar vida ao seu projeto?"
        description="Conte-me um pouco sobre seu negócio e o que você gostaria de construir."
        label="Solicitar orçamento pelo WhatsApp" href={quoteUrl()} />
    </div>
  );
}
