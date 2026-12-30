import { Link, useLocation } from "react-router-dom";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/csr/ArrowDown";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { ChatCircleDotsIcon } from "@phosphor-icons/react/dist/csr/ChatCircleDots";
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { ClockIcon } from "@phosphor-icons/react/dist/csr/Clock";
import { DeviceMobileIcon } from "@phosphor-icons/react/dist/csr/DeviceMobile";
import { FingerprintIcon } from "@phosphor-icons/react/dist/csr/Fingerprint";
import { LayoutIcon } from "@phosphor-icons/react/dist/csr/Layout";
import { ListChecksIcon } from "@phosphor-icons/react/dist/csr/ListChecks";

import { projects } from "@/constants/projects";
import {
  benefits,
  faq,
  plans,
  process,
  quoteUrl,
  solutions,
} from "@/constants/services";

import Timeline from "@/components/animations/Timeline";
import { revealOnScroll } from "@/components/animations/revealOnScroll";
import { Container, Section, SectionHeading } from "@/components/layout";
import ProjectCollage from "@/components/projects/ProjectCollage";
import ProjectGrid from "@/components/projects/ProjectGrid";
import SectionCTA from "@/components/sections/SectionCTA";
import { Accordion, Button, Icon } from "@/components/ui";
import TextLink from "@/components/ui/TextLink";

const commercialProjects = projects.filter(
  (project) => project.category === "sites",
);
const benefitIcons = [
  FingerprintIcon,
  DeviceMobileIcon,
  ListChecksIcon,
  ChatCircleDotsIcon,
];

function ServicesHero() {
  const { search } = useLocation();

  return (
    <Section
      variant="light"
      spacing="none"
      className="page-entry pt-12 pb-15.5 editorial-mobile:pt-19 editorial-mobile:pb-21"
    >
      <Container className="grid items-center gap-8.5 editorial-mobile:grid-cols-[1.1fr_0.9fr] editorial-mobile:gap-9.5 editorial-desktop:grid-cols-[1.27fr_0.85fr] editorial-desktop:gap-16">
        <div className="intro-copy">
          <h1 className="mb-7 text-[clamp(52px,11.7vw,75px)] leading-[0.965] font-bold tracking-[-0.075em] editorial-mobile:text-[clamp(55px,7.3vw,104px)]">
            <span className="headline-line">Seu negócio,</span>{" "}
            <span className="headline-line">
              presente no <em className="text-editorial">digital.</em>
            </span>
          </h1>
          <p className="max-w-150 text-lg leading-lead text-muted editorial-mobile:text-xl editorial-mobile:leading-lead">
            Desenvolvo sites institucionais e landing pages personalizados para
            empresas e profissionais que desejam apresentar seu trabalho,
            fortalecer sua credibilidade e criar novas oportunidades de contato.
          </p>
          <div className="mt-7.5 flex flex-wrap gap-3">
            <Button
              as="a"
              href={quoteUrl()}
              rightIcon={<Icon svg={ArrowUpRightIcon} />}
            >
              Solicitar orçamento
            </Button>
            <Button
              as={Link}
              to={{ search, hash: "#sites" }}
              variant="secondary"
              rightIcon={<Icon svg={ArrowDownIcon} />}
            >
              Conhecer projetos
            </Button>
          </div>
        </div>
        <ProjectCollage className="editorial-desktop:scale-[1.17]" />
      </Container>
    </Section>
  );
}

function ServiceOptions() {
  return (
    <Section className="services-options border-t border-line">
      <Container>
        <SectionHeading
          {...revealOnScroll("heading", "scroll-only")}
          title="Um site para cada objetivo."
          size="editorial"
          align="left"
          maxWidth="full"
          description="Cada negócio possui necessidades diferentes. O desenvolvimento começa pela compreensão daquilo que você deseja comunicar e alcançar."
          className="mb-8 editorial-mobile:mb-12"
        />
        <div className="grid gap-y-10 editorial-mobile:grid-cols-2 editorial-mobile:gap-x-7 editorial-mobile:gap-y-0 editorial-desktop:gap-x-10">
          {solutions.map(({ title, description, illustration, examples }) => (
            <article
              {...revealOnScroll("row", "scroll-only")}
              key={title}
              className="group grid min-w-0 editorial-mobile:row-span-4 editorial-mobile:grid-rows-subgrid"
            >
              <div className="aspect-572/183 overflow-hidden rounded-card">
                <img
                  src={illustration}
                  alt=""
                  width={572}
                  height={183}
                  loading="lazy"
                  className="w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-editorial motion-safe:group-hover:scale-[1.025]"
                />
              </div>
              <h3 className="mt-5 text-[28px] leading-heading font-bold tracking-editorial editorial-desktop:mt-6 editorial-desktop:text-[32px]">
                {title}
              </h3>
              <p className="mt-3 text-muted editorial-desktop:mt-4">
                {description}
              </p>
              <ul
                role="list"
                className="mt-5 flex flex-col flex-wrap gap-x-5 gap-y-1.5 text-sm leading-copy text-muted sm:flex-row editorial-mobile:flex-col xl:flex-row"
              >
                {examples.map((example) => (
                  <li
                    key={example}
                    className="flex items-center gap-2 before:size-1.5 before:shrink-0 before:rounded-full before:bg-brand-primary"
                  >
                    {example}
                  </li>
                ))}
              </ul>
            </article>
          ))}
          <article
            {...revealOnScroll("row", "scroll-only")}
            className="grid items-start gap-y-4 rounded-card bg-paper p-5 sm:grid-cols-[auto_1fr] sm:gap-x-6 sm:p-8 editorial-mobile:col-span-2 editorial-mobile:mt-10 editorial-desktop:grid-cols-[auto_1fr_auto] editorial-desktop:gap-x-7 editorial-desktop:p-9"
          >
            <Icon svg={LayoutIcon} size="xl" color="brand" />
            <div>
              <h3 className="text-2xl leading-heading font-bold tracking-editorial sm:text-[28px]">
                Projetos personalizados
              </h3>
              <p className="mt-3 max-w-165 text-muted">
                Desenvolvimento adaptado às necessidades de negócios que exigem
                uma estrutura mais abrangente ou funcionalidades específicas,
                com escopo definido individualmente.
              </p>
            </div>
            <div className="text-[15px] sm:col-start-2 editorial-desktop:col-start-3 editorial-desktop:self-center">
              <TextLink
                href={quoteUrl(
                  "Olá, Murillo! Gostaria de conversar sobre um projeto personalizado para meu negócio.",
                )}
              >
                Vamos encontrar a solução ideal
              </TextLink>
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
      <Container className="grid items-center gap-8.5 editorial-mobile:gap-9.5 editorial-desktop:grid-cols-2 editorial-desktop:gap-18">
        <div>
          <h2 {...revealOnScroll("heading")} className="section-title mb-4.5">
            Desenvolvido com cuidado. Pensado para{" "}
            <em className="text-editorial">o seu negócio.</em>
          </h2>
          <p className="mb-5 text-muted">
            Acredito que um site profissional deve ir além da aparência. Ele
            precisa representar a identidade do negócio, comunicar suas
            informações com clareza e proporcionar uma experiência de navegação
            agradável.
          </p>
          <p className="text-muted">
            Conduzo cada projeto de maneira organizada, buscando compreender as
            necessidades do cliente e acompanhando o desenvolvimento até a
            publicação.
          </p>
        </div>
        <div className="@container">
          <div className="grid gap-x-8 gap-y-6 @min-[25rem]:grid-cols-2">
            {benefits.map(({ title, description }, index) => (
              <article
                {...revealOnScroll("row")}
                key={title}
                className="flex min-w-0 flex-col items-start border-t border-line pt-5.5"
              >
                <Icon
                  svg={benefitIcons[index]}
                  className="mb-3.5 size-5.75 text-action editorial-mobile:size-6.25"
                />
                <h3 className="mb-2.5 text-[23px] leading-heading font-bold tracking-[-0.035em]">
                  {title}
                </h3>
                <p className="text-muted">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

function DevelopmentProcess() {
  return (
    <Section variant="mist">
      <Container className="grid gap-8.5 editorial-mobile:grid-cols-[0.85fr_1.15fr] editorial-mobile:gap-16">
        <div>
          <h2 {...revealOnScroll("heading")} className="section-title mb-4.5">
            Da primeira conversa à{" "}
            <em className="text-editorial">publicação.</em>
          </h2>
          <p className="text-muted">
            Um processo claro e organizado para que você saiba como seu projeto
            será conduzido, do início ao fim.
          </p>
        </div>
        <Timeline className="ml-2.5 border-l border-[#a3b8d3] pl-7.5">
          {process.map(({ title, description }) => (
            <li
              key={title}
              {...revealOnScroll("milestone")}
              className="relative pb-7 before:absolute before:top-1 before:-left-9.75 before:size-4.25 before:rounded-full before:border-4 before:border-mist before:bg-brand-primary before:ring-1 before:ring-brand-primary"
            >
              <h3 className="mb-1.75 text-[23px] leading-heading font-bold tracking-editorial">
                {title}
              </h3>
              <p className="text-[15px] text-muted">{description}</p>
            </li>
          ))}
        </Timeline>
      </Container>
    </Section>
  );
}

function Plans() {
  return (
    <Section>
      <Container>
        <SectionHeading
          title="Escolha a solução ideal para seu negócio."
          size="editorial"
          align="left"
          maxWidth="full"
          description="Diferentes possibilidades de contratação, de acordo com as necessidades e a complexidade de cada projeto."
          className="mb-7 editorial-mobile:mb-11"
        />
        <div className="grid gap-4.5 editorial-mobile:grid-cols-3 editorial-mobile:gap-y-0">
          {plans.map((plan) => (
            <article
              key={plan.title}
              {...revealOnScroll("plan")}
              className={`relative flex min-w-0 flex-col rounded-card editorial-mobile:row-span-6 editorial-mobile:grid editorial-mobile:grid-rows-subgrid ${
                plan.recommended
                  ? "border-2 border-brand-primary bg-plan-highlight px-4.75 py-5.5 editorial-desktop:px-6.25 editorial-desktop:py-7"
                  : "border border-line bg-white px-5 py-5.75 editorial-desktop:px-6.5 editorial-desktop:py-7.25"
              }`}
            >
              {plan.recommended && (
                <p className="absolute -top-0.5 -right-0.5 rounded-tr-card rounded-bl-card bg-brand-primary px-3 py-1 text-xs leading-4 font-bold text-white">
                  Recomendado
                </p>
              )}
              <h3 className="text-[27px] leading-heading font-bold tracking-editorial">
                {plan.title}
              </h3>
              <div className="text-sm leading-copy text-muted">
                {plan.startingAt && "A partir de"}
              </div>
              <div>
                <p className="mt-2.5 text-[44px] leading-[1.1] font-bold tracking-[-0.06em] editorial-mobile:text-[34px] editorial-desktop:text-[42px]">
                  {plan.price}
                </p>
                <p className="mt-2 mb-5 flex items-center gap-2 text-sm leading-copy text-muted">
                  <Icon svg={ClockIcon} size="sm" />
                  {plan.deliveryEstimate}
                </p>
              </div>
              <p className="mb-5 text-sm leading-copy text-muted">
                {plan.description}
              </p>
              <ul className="mt-1.5 flex-1 space-y-2.5 border-t border-line pt-7 pb-8.5 text-sm leading-copy">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-baseline gap-2">
                    <Icon
                      svg={CheckIcon}
                      size="sm"
                      className="relative top-0.75 text-action"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                as="a"
                href={quoteUrl(
                  `Olá, Murillo! Gostaria de conversar sobre o plano ${plan.title}.`,
                )}
                variant={plan.recommended ? "default" : "secondary"}
                aria-label={`${plan.action} — plano ${plan.title}`}
                fullWidth
                rightIcon={<Icon svg={ArrowUpRightIcon} />}
              >
                {plan.action}
              </Button>
            </article>
          ))}
        </div>
        <p className="mt-6.5 text-muted">
          Não sabe qual plano escolher?{" "}
          <TextLink
            href={quoteUrl(
              "Olá, Murillo! Gostaria de ajuda para escolher o plano mais adequado para meu negócio.",
            )}
          >
            Vamos conversar
          </TextLink>
        </p>
      </Container>
    </Section>
  );
}

function ServicesFAQ() {
  return (
    <Section variant="light">
      <Container className="grid gap-3.5 editorial-mobile:grid-cols-[0.7fr_1.3fr] editorial-mobile:gap-16.5">
        <div>
          <h2 {...revealOnScroll("heading")} className="section-title mb-4.5">
            Dúvidas frequentes.
          </h2>
          <p className="text-muted">
            Informações importantes para começar seu projeto com clareza.
          </p>
        </div>
        <div className="border-t border-line [&>details:nth-child(3n+2)]:[--offset:var(--beat)] [&>details:nth-child(3n)]:[--offset:calc(2*var(--beat))]">
          {faq.map(({ title, description }, index) => (
            <Accordion
              key={title}
              {...revealOnScroll("row")}
              name="services-faq"
              open={index === 0 ? true : undefined}
              title={title}
              iconClassName="size-5.5"
              triggerClassName="gap-4.5 px-0 py-5.25 font-bold leading-copy motion-reduce:transition-none"
              contentClassName="relative -top-2 pr-8.75 pb-3.25 pl-0 text-[15px] leading-copy"
            >
              {description}
            </Accordion>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default function Services() {
  return (
    <div>
      <ServicesHero />
      <ServiceOptions />
      <Section
        id="sites"
        data-scroll-anchor
        tabIndex={-1}
        variant="light"
        className="scroll-mt-6"
      >
        <Container>
          <SectionHeading
            title="Conheça meu trabalho."
            size="editorial"
            align="left"
            maxWidth="full"
            description="Alguns dos negócios que já tiveram sua presença digital desenvolvida por mim."
            action={
              <TextLink to="/projetos?categoria=sites">
                Ver projetos de sites
              </TextLink>
            }
            className="mb-7 editorial-mobile:mb-11"
          />
          <ProjectGrid
            projects={commercialProjects}
            showTechnologies={false}
          />
        </Container>
      </Section>
      <Approach />
      <DevelopmentProcess />
      <Plans />
      <ServicesFAQ />
      <SectionCTA
        title="Vamos dar vida ao seu projeto?"
        description="Conte-me um pouco sobre seu negócio e o que você gostaria de construir."
        label="Solicitar orçamento pelo WhatsApp"
        background="white"
        href={quoteUrl()}
      />
    </div>
  );
}
