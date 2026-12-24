import { contacts } from "@/constants/site";

import { revealOnScroll } from "@/components/animations/revealOnScroll";
import { Container, Section } from "@/components/layout";
import TextLink from "@/components/ui/TextLink";

const technologies = [
  ["Front-end", "HTML, CSS, JavaScript, React, TypeScript"],
  ["Interfaces", "Tailwind CSS, Vite"],
  ["Back-end", "Node.js, Express, APIs REST"],
  ["Banco de dados", "PostgreSQL, Prisma"],
  ["Ferramentas", "Git, GitHub, Docker, Figma"],
];

export default function Technologies() {
  return (
    <Section className="border-t border-line">
      <Container className="grid gap-8.5 editorial-mobile:grid-cols-[1fr_1.65fr] editorial-mobile:gap-8 editorial-desktop:gap-16">
        <div>
          <h2 {...revealOnScroll("heading")} className="section-title mb-4.5">
            Tecnologias com as quais trabalho.
          </h2>
          <p className="mb-5 text-muted">
            Minha atuação tem foco em Front-end, com conhecimentos que abrangem
            diferentes etapas do desenvolvimento de software.
          </p>
          <TextLink href={contacts.github}>Acesse meu GitHub</TextLink>
        </div>
        <div>
          <dl>
            {technologies.map(([group, tools]) => (
              <div
                key={group}
                {...revealOnScroll("row")}
                className="grid grid-cols-[115px_1fr] gap-3 border-t border-line py-3.75 editorial-mobile:grid-cols-[165px_1fr] editorial-mobile:gap-4.5 editorial-mobile:py-4.5"
              >
                <dt className="text-sm leading-copy font-bold">{group}</dt>
                <dd className="text-[15px] text-muted">{tools}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5.5 text-sm leading-copy text-muted">
            Também utilizo inteligência artificial como apoio à análise,
            documentação e desenvolvimento, mantendo a atenção à qualidade e às
            decisões técnicas de cada projeto.
          </p>
        </div>
      </Container>
    </Section>
  );
}
