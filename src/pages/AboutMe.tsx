import { AtomIcon } from "@phosphor-icons/react/dist/csr/Atom";
import { CodeIcon } from "@phosphor-icons/react/dist/csr/Code";
import { GraduationCapIcon } from "@phosphor-icons/react/dist/csr/GraduationCap";

import { contacts } from "@/constants/site";

import Timeline from "@/components/animations/Timeline";
import { revealOnScroll } from "@/components/animations/revealOnScroll";
import { Container, Section, SectionHeading } from "@/components/layout";
import PersonalGallery from "@/components/sections/PersonalGallery";
import Portrait from "@/components/sections/Portrait";
import ResumeLink from "@/components/sections/ResumeLink";
import SectionCTA from "@/components/sections/SectionCTA";
import { Icon } from "@/components/ui";
import TextLink from "@/components/ui/TextLink";

const milestones = [
  {
    year: "2022",
    title: "Primeiros passos na programação",
    description:
      "Iniciei minha jornada na tecnologia estudando lógica de programação, Python e os fundamentos do desenvolvimento web.",
  },
  {
    year: "2023",
    title: "Descoberta do desenvolvimento web",
    description:
      "Comecei a estudar HTML, CSS e JavaScript, identificando-me com o front-end. Explorei React e Node.js por meio de projetos práticos.",
  },
  {
    year: "2024",
    title: "Aprofundamento técnico",
    description:
      "Iniciei minha formação Full Stack na Rocketseat, ampliando meus conhecimentos em front-end e back-end e aplicando-os no desenvolvimento de novos projetos.",
  },
  {
    year: "2025",
    title: "Formação acadêmica e experiência profissional",
    description:
      "Ingressei na graduação em Análise e Desenvolvimento de Sistemas pela Universidade Presbiteriana Mackenzie e iniciei minha atuação profissional na área de tecnologia.",
  },
  {
    year: "2026",
    title: "Consolidação técnica",
    description:
      "Concluí minha formação Full Stack, aprofundei meus conhecimentos em React e TypeScript e estudei inteligência artificial aplicada ao desenvolvimento de software.",
  },
];

const education = [
  {
    course: "Análise e Desenvolvimento de Sistemas",
    school: "Universidade Presbiteriana Mackenzie",
    status: "Em andamento",
    icon: GraduationCapIcon,
  },
  {
    course: "Formação Full Stack",
    school: "Rocketseat",
    status: "Concluída em 2026",
    icon: CodeIcon,
  },
  {
    course: "Formação em React",
    school: "Rocketseat",
    status: "Concluída em 2026",
    icon: AtomIcon,
  },
];

export default function AboutMe() {
  return (
    <div className="page-entry">
      <Section
        variant="light"
        spacing="none"
        className="pt-12.5 pb-9 editorial-mobile:pt-19 editorial-mobile:pb-14.5"
      >
        <Container className="grid items-start gap-8.5 editorial-mobile:grid-cols-2 editorial-mobile:gap-9.5 editorial-desktop:gap-18">
          <div className="intro-copy space-y-5 text-[17px] leading-[1.8] text-muted">
            <h1 className="mb-4 text-[55px] leading-[1.03] font-bold tracking-editorial text-ink editorial-mobile:text-[clamp(52px,6.3vw,90px)]">
              Prazer, sou <em className="text-editorial">Murillo.</em>
            </h1>
            <p>
              Ao longo da minha jornada em tecnologia, fui descobrindo
              diferentes possibilidades dentro do desenvolvimento de software. O
              que mais me chamou a atenção foi poder transformar ideias em
              interfaces e acompanhar cada detalhe tomando forma no navegador.
              Foi nesse processo que me identifiquei com o front-end e, desde
              então, venho aprofundando meus conhecimentos em desenvolvimento
              web.
            </p>
            <p>
              Acredito na constância como parte essencial da evolução. Busco
              desenvolver soluções bem construídas, organizadas e visualmente
              cuidadas, mas, acima de tudo, quero contribuir com produtos nos
              quais acredito e que possam gerar impacto positivo na vida das
              pessoas. É essa combinação entre propósito, aprendizado contínuo e
              atenção aos detalhes que direciona a carreira que venho
              construindo.
            </p>
            <TextLink href={contacts.linkedin}>Acesse meu LinkedIn</TextLink>
          </div>
          <Portrait variant="about" />
        </Container>
      </Section>
      <Section variant="mist">
        <Container>
          <SectionHeading
            title={
              <>
                Uma trajetória em{" "}
                <em className="text-editorial">constante evolução.</em>
              </>
            }
            description="Cada etapa da minha vida profissional contribuiu para a construção do desenvolvedor que sou hoje."
            align="left"
            maxWidth="full"
            size="editorial"
            className="mb-7 editorial-mobile:mb-11"
          />
          <Timeline className="ml-16.75 border-l border-[#9bb7d9] pl-5 editorial-mobile:ml-36.25 editorial-mobile:pl-11">
            {milestones.map(({ year, title, description }) => (
              <li
                key={year}
                {...revealOnScroll("milestone")}
                className="relative border-b border-line py-5.75 first:pt-0 before:absolute before:top-7.5 before:-left-6.75 before:size-3.25 before:rounded-full before:border-3 before:border-mist before:bg-brand-primary before:ring-1 before:ring-brand-primary first:before:top-1 editorial-mobile:grid editorial-mobile:grid-cols-[1fr_1.3fr] editorial-mobile:gap-8 editorial-mobile:py-6.75 editorial-mobile:before:top-8.5 editorial-mobile:before:-left-12.75 editorial-mobile:first:before:top-1.5 [&:first-child>time]:top-0"
              >
                <time
                  dateTime={year}
                  className="absolute top-6 right-[calc(100%+32px)] font-bold tracking-[-0.04em] text-action editorial-mobile:top-6.75 editorial-mobile:right-[calc(100%+76px)] editorial-mobile:text-[22px]"
                >
                  {year}
                </time>
                <h3 className="mb-2 text-[22px] leading-heading font-bold tracking-editorial editorial-mobile:mb-0 editorial-mobile:text-2xl">
                  {title}
                </h3>
                <p className="text-sm leading-copy text-muted editorial-mobile:text-base">
                  {description}
                </p>
              </li>
            ))}
          </Timeline>
        </Container>
      </Section>
      <Section>
        <Container>
          <SectionHeading
            title="Aprendizado contínuo."
            description="Combino formação acadêmica, estudos especializados e projetos práticos para ampliar minha capacidade de construir soluções de software."
            align="left"
            maxWidth="full"
            size="editorial"
            className="mb-7 editorial-mobile:mb-11"
          />
          <ul
            className="grid gap-3.5 editorial-mobile:grid-cols-3 editorial-mobile:gap-7"
            role="list"
          >
            {education.map(({ course, school, status, icon }) => (
              <li
                key={course}
                {...revealOnScroll("row")}
                className="border-t-2 border-brand-primary py-5.5"
              >
                <Icon
                  svg={icon}
                  size="lg"
                  weight="regular"
                  className="text-brand-primary"
                />
                <p className="my-2 text-[13px] font-bold tracking-[0.015em] text-action">
                  {status}
                </p>
                <h3 className="mb-3 text-[25px] leading-heading font-bold tracking-editorial text-pretty">
                  {course}
                </h3>
                <p className="my-2 text-muted">{school}</p>
              </li>
            ))}
          </ul>
          <div className="mt-5.5">
            <ResumeLink variant="button" />
          </div>
        </Container>
      </Section>
      <PersonalGallery />
      <SectionCTA
        title="Boas ideias começam com uma conversa."
        description="Estou aberto a novas oportunidades profissionais, parcerias e troca de experiências na área de tecnologia."
        label="Entre em contato"
        background="white"
        to="/contato"
      />
    </div>
  );
}
