import type { CSSProperties } from "react";

import type { Project } from "@/constants/projects";

import { revealOnScroll } from "@/components/animations/revealOnScroll";

import "./covers.css";

export type CoverComposition = "original" | "expanded";

interface ProjectCoverProps {
  project: Project;
  eager?: boolean;
  composition?: CoverComposition;
}

export default function ProjectCover({
  project,
  eager = false,
  composition = "original",
}: ProjectCoverProps) {
  const { cover, id, imageSrc, thumbnail } = project;
  const loading = eager ? "eager" : "lazy";
  const expanded = composition === "expanded";
  const palette = { "--cover-color": thumbnail.color } as CSSProperties;

  return (
    <div
      {...revealOnScroll("cover")}
      className={expanded
        ? "project-cover relative isolate aspect-16/10 overflow-hidden rounded-[5px] border border-black/5 bg-linear-to-br from-[color-mix(in_srgb,var(--cover-color),white_25%)] to-[color-mix(in_srgb,var(--cover-color),black_8%)]"
        : "project-cover project-cover-original"}
      style={expanded ? palette : undefined}
      data-project={id}
      data-composition={composition}
      role="img"
      aria-label={cover.alt}
    >
      <div className={expanded
        ? "cover-desktop absolute top-[9%] left-[5.5%] w-[84%] overflow-hidden rounded-md border border-black/10 bg-white shadow-[0_8px_22px_#12182530]"
        : "cover-desktop"}>
        <div
          className={expanded
            ? "flex h-2.5 items-center gap-0.75 border-b border-black/5 bg-gray-50 px-1.5"
            : "flex h-2.75 items-center gap-1 px-0.5 pb-0.5"}
          aria-hidden="true"
        >
          {[0, 1, 2].map(dot => (
            <i key={dot} className={expanded ? "size-0.75 rounded-full bg-gray-400" : undefined} />
          ))}
        </div>
        <img
          src={expanded ? thumbnail.desktop : imageSrc}
          loading={loading}
          decoding="async"
          alt=""
          className={expanded ? "w-full object-cover" : undefined}
          style={expanded ? {
            aspectRatio: thumbnail.desktopRatio ?? 1.83,
            objectPosition: thumbnail.desktopPosition ?? "center top",
          } : undefined}
        />
      </div>
      <div className={expanded
        ? "cover-phone absolute right-[4.5%] bottom-[7%] z-10 w-1/5 overflow-hidden rounded-md border border-white/80 bg-white p-0.5 shadow-[0_5px_16px_#12182538]"
        : "cover-phone"}>
        <img
          src={expanded ? thumbnail.mobile : cover.mobile}
          loading={loading}
          decoding="async"
          alt=""
          width={expanded ? undefined : 275}
          height={expanded ? undefined : 484}
          className={expanded ? "w-full rounded-sm object-cover" : undefined}
          style={expanded ? {
            aspectRatio: thumbnail.mobileRatio ?? "10 / 17",
            objectPosition: thumbnail.mobilePosition ?? "center top",
          } : undefined}
        />
      </div>
    </div>
  );
}
