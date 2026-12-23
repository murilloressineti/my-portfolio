import type { Project } from "@/constants/projects";
import ProjectCard from "./ProjectCard";

interface ProjectGridProps {
  projects: Project[];
  heading?: "h2" | "h3";
  category?: Project["category"];
}

export default function ProjectGrid({ projects, heading, category }: ProjectGridProps) {
  return (
    <div className="grid gap-[35px] editorial-mobile:grid-cols-2 editorial-mobile:gap-x-[34px] editorial-mobile:gap-y-[52px]">
      {projects.map(project => (
        <ProjectCard key={project.id} project={project} heading={heading} category={category} />
      ))}
    </div>
  );
}
