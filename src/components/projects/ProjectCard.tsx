import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { Icon } from "@/components/ui";
import type { Project } from "@/constants/projects";
import ProjectCover from "./ProjectCover";
import ProjectTags from "./ProjectTags";

interface ProjectCardProps {
  project: Project;
  heading?: "h2" | "h3";
  category?: Project["category"];
}

export default function ProjectCard({ project, heading: Heading = "h3", category }: ProjectCardProps) {
  return (
    <article className="min-w-0">
      <Link state={category ? { category } : null} to={`/projetos/${project.id}`} className="block" aria-label={`Conhecer ${project.title}`}>
        <ProjectCover project={project} />
        <p className="mt-3.5 mb-2 flex items-center gap-2 text-xs leading-[1.65] text-muted before:size-[7px] before:rounded-full before:bg-brand-primary editorial-mobile:mt-[19px]">
          {project.kind}
        </p>
        <div className="flex items-center justify-between gap-4">
          <Heading className="text-[26px] leading-[1.08] font-bold tracking-[-0.055em] editorial-mobile:text-[28px]">{project.title}</Heading>
          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line editorial-mobile:size-[41px]">
            <Icon svg={ArrowUpRightIcon} />
          </span>
        </div>
      </Link>
      <p className="mt-2.5 max-w-[510px] text-[15px] text-muted">{project.description}</p>
      <ProjectTags techs={project.techs} />
    </article>
  );
}
