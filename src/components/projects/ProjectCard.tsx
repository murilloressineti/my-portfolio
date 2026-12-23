import type { CSSProperties } from "react";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { Icon } from "@/components/ui";
import type { Project } from "@/constants/projects";
import ProjectCover from "./ProjectCover";

const colors: Record<string, string> = {
  React: "#61DAFB",
  TypeScript: "#3178C6",
  "Node.js": "#339933",
  PostgreSQL: "#336791",
  "Tailwind CSS": "#06B6D4",
  Axios: "#5A29E4",
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="min-w-0">
      <Link to={`/projetos/${project.id}`} className="block" aria-label={`Conhecer ${project.title}`}>
        <ProjectCover project={project} />
        <p className="mt-3.5 mb-2 flex items-center gap-2 text-xs leading-[1.65] text-muted before:size-[7px] before:rounded-full before:bg-brand-primary editorial-mobile:mt-[19px]">
          {project.kind}
        </p>
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-[26px] leading-[1.08] font-bold tracking-[-0.055em] editorial-mobile:text-[28px]">{project.title}</h3>
          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line editorial-mobile:size-[41px]">
            <Icon svg={ArrowUpRightIcon} />
          </span>
        </div>
      </Link>
      <p className="mt-2.5 max-w-[510px] text-[15px] text-muted">{project.description}</p>
      <ul className="mt-3.5 flex flex-wrap gap-[7px]">
        {project.techs.map((tech) => (
          <li key={tech} style={{ "--tech": colors[tech] } as CSSProperties}
            className="cursor-default rounded border border-line px-2.5 py-[5px] text-xs leading-[1.65] text-muted transition-colors duration-180 hover:border-(--tech) hover:bg-[color-mix(in_srgb,var(--tech)_13%,white)] hover:text-ink motion-reduce:transition-none">
            {tech}
          </li>
        ))}
      </ul>
    </article>
  );
}
