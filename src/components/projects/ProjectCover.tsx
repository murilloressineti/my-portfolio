import type { Project } from "@/constants/projects";
import "./covers.css";

export default function ProjectCover({ project }: { project: Project }) {
  const { cover, id, imageSrc } = project;
  if (!cover) return null;

  return (
    <div
      className="project-cover"
      data-project={id}
      role="img"
      aria-label={cover.alt}
    >
      <div className="cover-desktop">
        <div
          className="flex h-[11px] items-center gap-1 px-0.5 pb-0.5"
          aria-hidden="true"
        >
          <i />
          <i />
          <i />
        </div>
        <img
          src={cover.desktop ?? imageSrc}
          loading="lazy"
          decoding="async"
          alt=""
        />
      </div>
      <div className="cover-phone">
        <img
          src={cover.mobile}
          loading="lazy"
          decoding="async"
          alt=""
          width="275"
          height="484"
        />
      </div>
    </div>
  );
}
