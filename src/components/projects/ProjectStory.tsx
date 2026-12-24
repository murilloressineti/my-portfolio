import { Link, useLocation } from "react-router-dom";

import type { Project } from "@/constants/projects";
import { imageMetadata } from "@/constants/image-metadata";

import { revealOnScroll } from "@/components/animations/revealOnScroll";
import { Container, Section } from "@/components/layout";

function storyBlocks(project: Project) {
  const context = { id: "contexto", title: "Contexto", content: project.context };
  const role = { id: "atuacao", title: "Minha atuação", content: project.role };
  const stack = { id: "tecnologias", title: "Tecnologias", content: project.stack };

  if (project.category === "sites") {
    return [
      context,
      { id: "objetivo", title: "Objetivo", content: project.objective },
      { id: "solucao", title: "Solução desenvolvida", content: project.solution },
      role,
      stack,
    ];
  }

  return [
    context,
    { id: "funcionalidades", title: "Funcionalidades", content: project.features },
    role,
    stack,
    { id: "desafios", title: "Desafios e aprendizados", content: project.learning },
  ];
}

export default function ProjectStory({ project }: { project: Project }) {
  const blocks = storyBlocks(project);
  const { hash, state, search } = useLocation();

  return (
    <Section className="border-t border-line">
      <Container className="grid gap-9 editorial-mobile:grid-cols-[200px_1fr] editorial-desktop:grid-cols-[260px_1fr] editorial-desktop:gap-16">
        <nav aria-label="Neste projeto" className="hidden self-start editorial-mobile:block">
          <strong>Neste projeto</strong>
          {blocks.map(({ id, title }) => (
            <Link aria-current={hash === `#${id}` ? "location" : undefined} key={id} state={state} to={{ search, hash: `#${id}` }} className="story-link block border-b border-line py-2.25 text-sm leading-copy text-muted hover:text-action motion-safe:transition-colors">
              {title}
            </Link>
          ))}
        </nav>
        <div className="min-w-0">
          {blocks.map(({ id, title, content }) => (
            <article {...revealOnScroll("story")} key={id} className="mb-9 border-b border-line pb-9 text-[17px] text-muted">
              <h2 id={id} data-scroll-anchor tabIndex={-1} className="mb-4.5 scroll-mt-6 text-3xl leading-heading font-bold tracking-editorial text-ink editorial-mobile:text-[34px]">
                {title}
              </h2>
              {Array.isArray(content) ? (
                <ul className="mb-4 list-disc space-y-2 pl-5.5">
                  {content.map(feature => <li key={feature}>{feature}</li>)}
                </ul>
              ) : <p>{content}</p>}
            </article>
          ))}
          {project.id === "refund" && (
            <div {...revealOnScroll("photo")} className="overflow-hidden rounded border border-line bg-paper">
              <div aria-hidden="true" className="flex h-6 items-center gap-1.5 px-3">
                <span className="size-2 rounded-full bg-[#ff605c]" />
                <span className="size-2 rounded-full bg-[#ffbd44]" />
                <span className="size-2 rounded-full bg-[#00ca4e]" />
              </div>
              <img src={project.imageSrc} alt={project.cover.alt} loading="lazy"
                width={imageMetadata[project.imageSrc].width}
                height={imageMetadata[project.imageSrc].height}
                className="aspect-2/1 w-full object-cover object-top" />
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
