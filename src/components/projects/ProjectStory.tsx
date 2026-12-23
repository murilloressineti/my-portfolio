import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Container, Section } from "@/components/layout";
import type { Project } from "@/constants/projects";
import { imageMetadata } from "@/constants/image-metadata";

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
  const { hash, state, search, key } = useLocation();

  // A rota pode terminar de carregar depois da tentativa de rolagem do navegador.
  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (target?.matches("article h2")) {
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    }
  }, [hash, key]);

  return (
    <Section className="border-t border-line">
      <Container className="grid gap-9 editorial-mobile:grid-cols-[200px_1fr] editorial-desktop:grid-cols-[260px_1fr] editorial-desktop:gap-16">
        <nav aria-label="Neste projeto" className="hidden self-start editorial-mobile:block">
          <strong>Neste projeto</strong>
          {blocks.map(({ id, title }) => (
            <Link key={id} state={state} to={{ search, hash: `#${id}` }} className="block border-b border-line py-[9px] text-sm leading-[1.65] text-muted hover:text-action motion-safe:transition-colors">
              {title}
            </Link>
          ))}
        </nav>
        <div className="min-w-0">
          {blocks.map(({ id, title, content }) => (
            <article key={id} className="mb-9 border-b border-line pb-9 text-[17px] text-muted">
              <h2 id={id} tabIndex={-1} className="mb-[18px] scroll-mt-6 text-[30px] leading-[1.08] font-bold tracking-[-0.055em] text-ink editorial-mobile:text-[34px]">
                {title}
              </h2>
              {Array.isArray(content) ? (
                <ul className="mb-4 list-disc space-y-2 pl-[22px]">
                  {content.map(feature => <li key={feature}>{feature}</li>)}
                </ul>
              ) : <p>{content}</p>}
            </article>
          ))}
          {project.id === "refund" && (
            <div className="overflow-hidden rounded border border-line bg-paper">
              <div aria-hidden="true" className="flex h-6 items-center gap-1.5 px-3">
                <span className="size-2 rounded-full bg-[#ff605c]" />
                <span className="size-2 rounded-full bg-[#ffbd44]" />
                <span className="size-2 rounded-full bg-[#00ca4e]" />
              </div>
              <img src={project.imageSrc} alt={project.cover.alt} loading="lazy"
                width={imageMetadata[project.imageSrc].width}
                height={imageMetadata[project.imageSrc].height}
                className="aspect-[2/1] w-full object-cover object-top" />
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
