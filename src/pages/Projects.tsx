import { useSearchParams } from "react-router-dom";
import { Container, Section } from "@/components/layout";
import ProjectGrid from "@/components/projects/ProjectGrid";
import SectionCTA from "@/components/sections/SectionCTA";
import { projects, type Project } from "@/constants/projects";

const filters = [
  { category: undefined, label: "Todos" },
  { category: "aplicacoes", label: "Aplicações e sistemas" },
  { category: "sites", label: "Sites institucionais" },
] satisfies { category?: Project["category"]; label: string }[];

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const active = filters.find(filter => filter.category === params.get("categoria"))?.category;
  const results = active ? projects.filter(project => project.category === active) : projects;

  function select(category?: Project["category"]) {
    const next = new URLSearchParams(params);
    if (category) next.set("categoria", category);
    else next.delete("categoria");
    if (next.toString() !== params.toString()) setParams(next);
  }

  return (
    <div className="motion-safe:animate-page-in">
      <Section variant="light" spacing="none" className="pt-[50px] pb-9 editorial-mobile:pt-[76px] editorial-mobile:pb-[58px]">
        <Container>
          <h1 className="mb-4 text-[58px] leading-[1.08] font-bold tracking-[-0.055em] editorial-mobile:text-[clamp(58px,7.3vw,96px)]">
            Projetos<span className="text-brand-primary">.</span>
          </h1>
          <p className="max-w-[600px] text-lg leading-[1.7] text-muted editorial-mobile:text-xl editorial-mobile:leading-[1.7]">
            Aplicações, sistemas e sites que representam minha evolução como desenvolvedor e minha maneira de transformar diferentes necessidades em soluções digitais.
          </p>
        </Container>
      </Section>
      <Section spacing="none" className="pt-9 pb-14 editorial-mobile:pb-section">
        <Container>
          <div role="group" aria-label="Filtrar projetos" className="mb-10 flex flex-wrap gap-2.5">
            {filters.map(({ category, label }) => (
              <button key={label} type="button" aria-pressed={active === category}
                onClick={() => select(category)}
                className="cursor-pointer rounded-[5px] border border-line px-[17px] py-[11px] text-sm leading-[1.65] font-bold text-muted motion-safe:transition-colors aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white aria-[pressed=false]:hover:border-brand-primary aria-[pressed=false]:hover:text-action">
                {label}
              </button>
            ))}
          </div>
          <p className="sr-only" role="status">{results.length} projetos</p>
          <ProjectGrid projects={results} heading="h2" category={active} />
        </Container>
      </Section>
      <SectionCTA title="Tem um projeto em mente?"
        description="Estou aberto a novas oportunidades e desafios que envolvam desenvolvimento de software e experiências digitais."
        label="Vamos conversar" to="/contato" />
    </div>
  );
}
