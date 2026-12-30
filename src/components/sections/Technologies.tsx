import { DatabaseIcon } from "@phosphor-icons/react/dist/csr/Database";
import { HardDrivesIcon } from "@phosphor-icons/react/dist/csr/HardDrives";
import { MonitorIcon } from "@phosphor-icons/react/dist/csr/Monitor";
import { PaletteIcon } from "@phosphor-icons/react/dist/csr/Palette";
import { SparkleIcon } from "@phosphor-icons/react/dist/csr/Sparkle";
import { WrenchIcon } from "@phosphor-icons/react/dist/csr/Wrench";

import { contacts } from "@/constants/site";

import { revealOnScroll } from "@/components/animations/revealOnScroll";
import { Container, Section } from "@/components/layout";
import { Icon } from "@/components/ui";
import TextLink from "@/components/ui/TextLink";

const technologies = [
  {
    group: "Front-end",
    tools: "HTML, CSS, JavaScript, TypeScript, React",
    icon: MonitorIcon,
  },
  {
    group: "Estilização",
    tools: "Tailwind CSS, Tailwind Variants",
    icon: PaletteIcon,
  },
  {
    group: "Back-end",
    tools: "Node.js, Express, APIs REST",
    icon: HardDrivesIcon,
  },
  { group: "Dados", tools: "PostgreSQL, Prisma", icon: DatabaseIcon },
  {
    group: "Ferramentas",
    tools: "Git, GitHub, Docker, Vite, Figma",
    icon: WrenchIcon,
  },
  {
    group: "Inteligência artificial",
    tools: "ChatGPT, Claude, Codex",
    icon: SparkleIcon,
  },
];

export default function Technologies() {
  return (
    <Section className="border-t border-line">
      <Container className="grid gap-8.5 editorial-mobile:grid-cols-[1fr_1.65fr] editorial-mobile:gap-8 editorial-desktop:gap-16">
        <div>
          <h2 {...revealOnScroll("heading")} className="section-title mb-4.5">
            Tecnologias que utilizo.
          </h2>
          <p className="mb-5 text-muted">
            Minha atuação tem foco em Front-end, com conhecimentos que abrangem
            diferentes etapas do desenvolvimento de software.
          </p>
          <TextLink href={contacts.github}>Acesse meu GitHub</TextLink>
        </div>
        <div>
          <dl>
            {technologies.map(({ group, tools, icon }) => (
              <div
                key={group}
                {...revealOnScroll("row")}
                className="grid grid-cols-[clamp(9.5rem,38%,11.5rem)_minmax(0,1fr)] items-center gap-x-4 border-t border-line py-3.75 editorial-mobile:grid-cols-[clamp(11.5rem,32%,12.5rem)_minmax(0,1fr)] editorial-mobile:gap-x-6 editorial-mobile:py-4.5"
              >
                <dt className="flex items-center gap-2 text-sm leading-copy font-bold">
                  <Icon
                    svg={icon}
                    size="md"
                    weight="regular"
                    color="secondary"
                  />
                  <span>{group}</span>
                </dt>
                <dd className="text-[15px] wrap-anywhere text-muted">
                  {tools}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  );
}
