import { ArrowLeftIcon } from "@phosphor-icons/react/dist/csr/ArrowLeft";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";

import { projects, type Project } from "@/constants/projects";

import { Container, Section, SectionHeading } from "@/components/layout";
import { Button, Icon } from "@/components/ui";
import TextLink from "@/components/ui/TextLink";
import ProjectCover from "@/components/projects/ProjectCover";
import ProjectGrid from "@/components/projects/ProjectGrid";
import ProjectStory from "@/components/projects/ProjectStory";
import ProjectTags from "@/components/projects/ProjectTags";
import SectionCTA from "@/components/sections/SectionCTA";

function ProjectIntro({ project }: { project: Project }) {
  const { state } = useLocation();
  const back =
    state?.category === project.category
      ? `/projetos?categoria=${project.category}`
      : "/projetos";
  const site = project.category === "sites";
  const arrow = <Icon svg={ArrowUpRightIcon} />;

  return (
    <Section
      variant="light"
      spacing="none"
      className="pt-12.5 pb-9 editorial-mobile:pt-19 editorial-mobile:pb-14.5"
    >
      <Container>
        <Link
          to={back}
          className="text-link back-link inline-flex items-center gap-2.5 border-b border-link-line py-0.5 leading-normal font-bold text-action hover:border-action motion-safe:transition-colors"
        >
          <Icon svg={ArrowLeftIcon} />
          Voltar aos projetos
        </Link>
        <div className="mt-8.5 grid items-center gap-8.5 editorial-mobile:grid-cols-[0.9fr_1.1fr] editorial-mobile:gap-8 editorial-desktop:gap-14">
          <div className="intro-copy min-w-0">
            <p className="mb-3.5 text-[13px] font-bold tracking-[0.015em] text-action">
              {project.kind}
            </p>
            <h1 className="mb-4 text-[min(16vw,56px)] leading-heading font-bold tracking-editorial editorial-mobile:text-[clamp(50px,6vw,83px)]">
              {project.title}
              <span className="text-brand-primary">.</span>
            </h1>
            <p className="mb-5 max-w-150 text-lg leading-lead text-muted editorial-mobile:text-xl editorial-mobile:leading-lead">
              {project.description}
            </p>
            <ProjectTags techs={project.techs} />
            <div className="mt-7.5 flex flex-wrap gap-3 max-editorial-mobile:*:grow">
              <Button as="a" href={project.deployUrl} rightIcon={arrow}>
                {site ? "Visitar site" : "Acessar aplicação"}
              </Button>
              {site ? (
                <Button
                  as={Link}
                  to="/servicos"
                  variant="secondary"
                  rightIcon={arrow}
                >
                  Conhecer meus serviços
                </Button>
              ) : (
                <Button
                  as="a"
                  href={project.githubUrl}
                  variant="secondary"
                  rightIcon={arrow}
                >
                  Acessar repositório
                </Button>
              )}
            </div>
          </div>
          <ProjectCover project={project} eager />
        </div>
      </Container>
    </Section>
  );
}

export default function ProjectDetails() {
  const { id } = useParams();
  const { search, hash, state } = useLocation();
  if (id === "agendamento-petshop") {
    return (
      <Navigate
        replace
        to={{ pathname: "/projetos/agenda-petshop", search, hash }}
        state={state}
      />
    );
  }

  const projectIndex = projects.findIndex((item) => item.id === id);
  const project = projects[projectIndex];
  if (!project) {
    return (
      <Section variant="light">
        <Container className="intro-copy">
          <h1 className="section-title mb-6">Projeto não encontrado.</h1>
          <TextLink to="/projetos">Voltar aos projetos</TextLink>
        </Container>
      </Section>
    );
  }

  const related = Array.from(
    { length: Math.min(2, projects.length - 1) },
    (_, offset) => projects[(projectIndex + offset + 1) % projects.length],
  );
  return (
    <div key={id} className="page-entry">
      <ProjectIntro project={project} />
      <ProjectStory project={project} />
      {related.length > 0 && (
        <Section variant="light">
          <Container>
            <SectionHeading
              title="Veja outros projetos."
              align="left"
              maxWidth="full"
              size="editorial"
              titleClassName="editorial-mobile:mb-4.5"
              className="mb-7 max-editorial-mobile:gap-4.5 editorial-mobile:mb-11"
              action={<TextLink to="/projetos">Ver todos os projetos</TextLink>}
            />
            <ProjectGrid projects={related} />
          </Container>
        </Section>
      )}
      {project.category === "sites" ? (
        <SectionCTA
          title="Vamos dar vida ao seu projeto?"
          description="Conheça as possibilidades de desenvolvimento de um site para seu negócio."
          label="Conhecer serviços"
          background="white"
          to="/servicos"
        />
      ) : (
        <SectionCTA
          title="Vamos construir algo juntos?"
          description="Estou aberto a novas oportunidades e desafios."
          label="Vamos conversar"
          background="white"
          to="/contato"
        />
      )}
    </div>
  );
}
