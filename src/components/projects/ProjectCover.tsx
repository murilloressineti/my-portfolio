import type { Project } from "@/constants/projects";

import { revealOnScroll } from "@/components/animations/revealOnScroll";
import "./covers.css";

export default function ProjectCover({ project, eager = false }: { project: Project; eager?: boolean }) {
  const { cover, id, imageSrc } = project;
  const loading = eager ? "eager" : "lazy";

  return (
    <div
      {...revealOnScroll("cover")}
      className="project-cover"
      data-project={id}
      role="img"
      aria-label={cover.alt}
    >
      <div className="cover-desktop">
        <div
          className="flex h-2.75 items-center gap-1 px-0.5 pb-0.5"
          aria-hidden="true"
        >
          <i />
          <i />
          <i />
        </div>
        <img
          src={cover.desktop ?? imageSrc}
          loading={loading}
          decoding="async"
          alt=""
        />
      </div>
      <div className="cover-phone">
        <img
          src={cover.mobile}
          loading={loading}
          decoding="async"
          alt=""
          width="275"
          height="484"
        />
      </div>
    </div>
  );
}
