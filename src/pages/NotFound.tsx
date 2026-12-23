import { Link } from "react-router-dom";

import { Container, Section } from "@/components/layout";

export default function NotFound() {
  return (
    <Section variant="light">
      <Container>
        <h1 className="mb-4 text-4xl font-bold">Página não encontrada</h1>
        <Link className="text-text-brand underline" to="/">Voltar ao início</Link>
      </Container>
    </Section>
  );
}
