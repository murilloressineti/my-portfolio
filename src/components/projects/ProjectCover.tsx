import type { CSSProperties } from "react";

import type { Project } from "@/constants/projects";

import { revealOnScroll } from "@/components/animations/revealOnScroll";

import "./covers.css";

interface ProjectCoverProps {
  project: Project;
  eager?: boolean;
  inCollage?: boolean;
}

export default function ProjectCover({ project, eager = false, inCollage = false }: ProjectCoverProps) {
  const { cover, thumbnail } = project;
  const loading = eager ? "eager" : "lazy";
  const palette = { "--cover-color": thumbnail.color } as CSSProperties;

  return (
    <div
      {...(!inCollage && revealOnScroll("cover"))}
      className="project-cover relative isolate aspect-16/10 overflow-hidden rounded-[5px] border border-black/5 bg-linear-to-br from-[color-mix(in_srgb,var(--cover-color),white_25%)] to-[color-mix(in_srgb,var(--cover-color),black_8%)]"
      style={palette}
      role="img"
      aria-label={cover.alt}
    >
      <div className="cover-desktop absolute top-[9%] left-[5.5%] w-[84%] overflow-hidden rounded-md border border-black/10 bg-white shadow-[0_8px_22px_#12182530]">
        <div
          className="flex h-2.5 items-center gap-0.75 border-b border-black/5 bg-gray-50 px-1.5"
          aria-hidden="true"
        >
          {[0, 1, 2].map(dot => (
            <i key={dot} className="size-0.75 rounded-full bg-gray-400" />
          ))}
        </div>
        <img
          src={thumbnail.desktop}
          loading={loading}
          fetchPriority={eager ? "high" : undefined}
          decoding="async"
          alt=""
          className="w-full object-cover"
          style={{
            aspectRatio: thumbnail.desktopRatio ?? 1.83,
            objectPosition: thumbnail.desktopPosition ?? "center top",
          }}
        />
      </div>
      <div className="cover-phone absolute right-[4.5%] bottom-[7%] z-10 w-1/5 overflow-hidden rounded-md border border-white/80 bg-white p-0.5 shadow-[0_5px_16px_#12182538]">
        <img
          src={thumbnail.mobile}
          loading={loading}
          decoding="async"
          alt=""
          className="w-full rounded-sm object-cover"
          style={{
            aspectRatio: thumbnail.mobileRatio ?? "10 / 17",
            objectPosition: thumbnail.mobilePosition ?? "center top",
          }}
        />
      </div>
    </div>
  );
}
