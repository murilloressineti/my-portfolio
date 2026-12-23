import type { CSSProperties } from "react";
import type { Technology } from "@/constants/projects";

const colors: Record<Technology, string> = {
  React: "#61DAFB",
  TypeScript: "#3178C6",
  "Node.js": "#339933",
  PostgreSQL: "#336791",
  "Tailwind CSS": "#06B6D4",
  Axios: "#5A29E4",
  HTML: "#E34F26",
  CSS: "#1572B6",
  JavaScript: "#D9B900",
};

export default function ProjectTags({ techs }: { techs: Technology[] }) {
  return (
    <ul className="mt-3.5 flex flex-wrap gap-[7px]">
      {techs.map((tech) => (
        <li key={tech} style={{ "--tech": colors[tech] } as CSSProperties}
          className="cursor-default rounded border border-line px-2.5 py-[5px] text-xs leading-[1.65] text-muted transition-colors duration-180 hover:border-(--tech) hover:bg-[color-mix(in_srgb,var(--tech)_13%,white)] hover:text-ink motion-reduce:transition-none">
          {tech}
        </li>
      ))}
    </ul>
  );
}
