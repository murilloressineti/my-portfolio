import { ArrowLeftIcon, ArrowUpRightIcon } from "@phosphor-icons/react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { Container, Section, SectionHeading } from "@/components/layout";
import { Button, Icon } from "@/components/ui";
import TextLink from "@/components/ui/TextLink";
import ProjectCover from "@/components/projects/ProjectCover";
import ProjectGrid from "@/components/projects/ProjectGrid";
import ProjectStory from "@/components/projects/ProjectStory";
import ProjectTags from "@/components/projects/ProjectTags";
import SectionCTA from "@/components/sections/SectionCTA";
import { projects, type Project } from "@/constants/projects";

function ProjectIntro({ project }: { project: Project }) {
  const { state } = useLocation();
  const back = state?.category === project.category
    ? `/projetos?categoria=${project.category}`
    : "/projetos";
  const site = project.category === "sites";
  const arrow = <Icon svg={ArrowUpRightIcon} />;

  return (
    <Section variant="light" spacing="none" className="pt-[50px] pb-9 editorial-mobile:pt-[76px] editorial-mobile:pb-[58px]">
      <Container>
        <Link to={back} className="inline-flex items-center gap-2.5 border-b border-[#9ab6db] py-0.5 leading-normal font-bold text-action hover:border-action motion-safe:transition-colors">
          <Icon svg={ArrowLeftIcon} />Voltar aos projetos
        </Link>
        <div className="mt-[34px] grid items-center gap-[34px] editorial-mobile:grid-cols-[0.9fr_1.1fr] editorial-mobile:gap-8 editorial-desktop:gap-14">
          <div className="min-w-0">
            <p className="mb-3.5 text-[13px] font-bold tracking-[0.015em] text-action">{project.kind}</p>
            <h1 className="mb-4 text-[min(16vw,56px)] leading-[1.08] font-bold tracking-[-0.055em] editorial-mobile:text-[clamp(50px,6vw,83px)]">
              {project.title}<span className="text-brand-primary">.</span>
            </h1>
            <p className="mb-5 max-w-[600px] text-lg leading-[1.7] text-muted editorial-mobile:text-xl editorial-mobile:leading-[1.7]">{project.description}</p>
            <ProjectTags techs={project.techs} />
            <div className="mt-[30px] flex flex-wrap gap-3 max-editorial-mobile:*:grow">
              <Button as="a" href={project.deployUrl} rightIcon={arrow}>
                {site ? "Visitar site" : "Acessar aplicação"}
              </Button>
              {site ? (
                <Button as={Link} to="/servicos" variant="secondary" rightIcon={arrow}>Conhecer meus serviços</Button>
              ) : (
                <Button as="a" href={project.githubUrl} variant="secondary" rightIcon={arrow}>Acessar repositório</Button>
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
    return <Navigate replace to={{ pathname: "/projetos/agenda-petshop", search, hash }} state={state} />;
  }

  const project = projects.find(item => item.id === id);
  if (!project) {
    return (
      <Section variant="light">
        <Container>
          <h1 className="section-title mb-6">Projeto não encontrado.</h1>
          <TextLink to="/projetos">Voltar aos projetos</TextLink>
        </Container>
      </Section>
    );
  }

  const related = projects.filter(item => item.id !== id).slice(0, 2);
  return (
    <div key={id} className="motion-safe:animate-page-in">
      <ProjectIntro project={project} />
      <ProjectStory project={project} />
      <Section variant="light">
        <Container>
          <SectionHeading title="Veja outros projetos." align="left" maxWidth="full"
            size="editorial" titleClassName="editorial-mobile:mb-[18px]"
            className="mb-7 max-editorial-mobile:gap-[18px] editorial-mobile:mb-11"
            action={<TextLink to="/projetos">Ver todos os projetos</TextLink>} />
          <ProjectGrid projects={related} />
        </Container>
      </Section>
      {project.category === "sites" ? (
        <SectionCTA title="Vamos dar vida ao seu projeto?"
          description="Conheça as possibilidades de desenvolvimento de um site para seu negócio."
          label="Conhecer serviços" to="/servicos" />
      ) : (
        <SectionCTA title="Vamos construir algo juntos?"
          description="Estou aberto a novas oportunidades e desafios."
          label="Vamos conversar" to="/contato" />
      )}
    </div>
  );
}
