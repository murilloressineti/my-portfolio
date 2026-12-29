import { motion, useReducedMotion } from "motion/react";
import { useSearchParams } from "react-router-dom";

import { layoutTransition } from "@/config/animations";
import { projects, type Project } from "@/constants/projects";

import { Container, Section } from "@/components/layout";
import ProjectGrid from "@/components/projects/ProjectGrid";
import SectionCTA from "@/components/sections/SectionCTA";

const filters = [
  { category: undefined, label: "Todos" },
  { category: "aplicacoes", label: "Aplicações e sistemas" },
  { category: "sites", label: "Sites institucionais" },
] satisfies { category?: Project["category"]; label: string }[];

export default function Projects() {
  const reduced = useReducedMotion();
  const [params, setParams] = useSearchParams();
  const active = filters.find(
    (filter) => filter.category === params.get("categoria"),
  )?.category;
  const results = active
    ? projects.filter((project) => project.category === active)
    : projects;

  function select(category?: Project["category"]) {
    const next = new URLSearchParams(params);
    if (category) next.set("categoria", category);
    else next.delete("categoria");
    if (next.toString() !== params.toString()) setParams(next);
  }

  return (
    <div className="page-entry">
      <Section
        variant="light"
        spacing="none"
        className="pt-12.5 pb-9 editorial-mobile:pt-19 editorial-mobile:pb-14.5"
      >
        <Container className="intro-copy">
          <h1 className="mb-4 text-[58px] leading-heading font-bold tracking-editorial editorial-mobile:text-[clamp(58px,7.3vw,96px)]">
            Projetos<span className="text-brand-primary">.</span>
          </h1>
          <p className="max-w-150 text-lg leading-lead text-muted editorial-mobile:text-xl editorial-mobile:leading-lead">
            Aplicações, sistemas e sites que representam minha evolução como
            desenvolvedor e minha maneira de transformar diferentes necessidades
            em soluções digitais.
          </p>
        </Container>
      </Section>
      <Section
        spacing="none"
        className="pt-9 pb-14 editorial-mobile:pb-section"
      >
        <Container>
          <div
            role="group"
            aria-label="Filtrar projetos"
            className="mb-10 flex flex-wrap gap-2.5"
          >
            {filters.map(({ category, label }) => (
              <button
                key={label}
                type="button"
                aria-pressed={active === category}
                onClick={() => select(category)}
                className="category-filter relative isolate cursor-pointer rounded-[5px] border border-line px-4.25 py-2.75 text-sm leading-copy font-bold text-muted motion-safe:transition-colors aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white aria-[pressed=false]:hover:border-brand-primary aria-[pressed=false]:hover:text-action"
              >
                {active === category && (
                  <motion.span
                    aria-hidden="true"
                    layoutId={reduced ? undefined : "active-category"}
                    transition={layoutTransition}
                    className="pointer-events-none absolute -inset-px rounded-[inherit] border border-ink"
                  />
                )}
                {label}
              </button>
            ))}
          </div>
          <p className="sr-only" role="status">
            {results.length} projetos
          </p>
          <ProjectGrid coverComposition="expanded" animateFilter projects={results} heading="h2" category={active} />
        </Container>
      </Section>
      <SectionCTA
        title="Tem um projeto em mente?"
        description="Estou aberto a novas oportunidades e desafios que envolvam desenvolvimento de software e experiências digitais."
        label="Vamos conversar"
        to="/contato"
      />
    </div>
  );
}
