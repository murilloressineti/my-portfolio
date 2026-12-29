import { projects } from "@/constants/projects";

import { revealOnScroll } from "@/components/animations/revealOnScroll";
import ProjectCover, { type CoverComposition } from "./ProjectCover";

export default function ProjectCollage({
  coverComposition,
}: {
  coverComposition?: CoverComposition;
}) {
  return (
    <div
      {...revealOnScroll("collage")}
      aria-hidden="true"
      className="project-collage relative isolate h-61.25 w-full max-w-110 min-[490px]:h-72.5 editorial-mobile:h-65 editorial-mobile:max-w-none editorial-desktop:h-82.5"
    >
      {projects
        .filter((project) => project.category === "sites")
        .map((project) => (
          <div
            key={project.id}
            className="absolute rounded-md p-px first:top-2.5 first:left-0 first:w-4/5 first:shadow-[0_9px_30px_#323b4c14] last:top-[38%] last:right-0 last:w-[76%] last:shadow-[0_14px_40px_#323b4c22]"
          >
            <ProjectCover project={project} composition={coverComposition} />
          </div>
        ))}
    </div>
  );
}
