import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { useIsPresent } from "motion/react";
import { Link } from "react-router-dom";

import type { Project } from "@/constants/projects";

import { Icon } from "@/components/ui";

import ProjectCover, { type CoverComposition } from "./ProjectCover";
import ProjectTags from "./ProjectTags";

interface ProjectCardProps {
  project: Project;
  showTechnologies?: boolean;
  coverComposition?: CoverComposition;
  heading?: "h2" | "h3";
  category?: Project["category"];
}

export default function ProjectCard({ project, heading: Heading = "h3", category, coverComposition, showTechnologies = true }: ProjectCardProps) {
  const present = useIsPresent();

  return (
    <article inert={!present} className="project-card min-w-0">
      <Link state={category ? { category } : null} to={`/projetos/${project.id}`} className="block" aria-label={`Conhecer ${project.title}`}>
        <ProjectCover project={project} composition={coverComposition} />
        <p className="mt-3.5 mb-2 flex items-center gap-2 text-xs leading-copy text-muted before:size-1.75 before:rounded-full before:bg-brand-primary editorial-mobile:mt-4.75">
          {project.kind}
        </p>
        <div className="flex items-center justify-between gap-4">
          <Heading className="text-[26px] leading-heading font-bold tracking-editorial editorial-mobile:text-[28px]">{project.title}</Heading>
          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line editorial-mobile:size-10.25">
            <Icon svg={ArrowUpRightIcon} />
          </span>
        </div>
      </Link>
      <p className="mt-2.5 max-w-127.5 text-[15px] text-muted">{project.description}</p>
      {showTechnologies && <ProjectTags techs={project.techs} />}
    </article>
  );
}
