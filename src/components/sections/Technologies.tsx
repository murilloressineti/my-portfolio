import { Container, Section } from "@/components/layout";
import TextLink from "@/components/ui/TextLink";
import { contacts } from "@/constants/site";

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
      <Container className="grid gap-[34px] editorial-mobile:grid-cols-[1fr_1.65fr] editorial-mobile:gap-8 editorial-desktop:gap-16">
        <div>
          <h2 className="section-title mb-[18px]">
            Tecnologias com as quais trabalho.
          </h2>
          <p className="mb-5 text-muted">
            Minha atuação tem foco em Front-end, com conhecimentos que abrangem
            diferentes etapas do desenvolvimento de software.
          </p>
          <TextLink to={contacts.github}>Acesse meu GitHub</TextLink>
        </div>
        <div>
          <dl>
            {technologies.map(([group, tools]) => (
              <div
                key={group}
                className="grid grid-cols-[115px_1fr] gap-3 border-t border-line py-[15px] editorial-mobile:grid-cols-[165px_1fr] editorial-mobile:gap-[18px] editorial-mobile:py-[18px]"
              >
                <dt className="text-sm leading-[1.65] font-bold">{group}</dt>
                <dd className="text-[15px] text-muted">{tools}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-[22px] text-sm leading-[1.65] text-muted">
            Também utilizo inteligência artificial como apoio à análise,
            documentação e desenvolvimento, mantendo a atenção à qualidade e às
            decisões técnicas de cada projeto.
          </p>
        </div>
      </Container>
    </Section>
  );
}
