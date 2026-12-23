import { useParams } from "react-router-dom";

import { Container, Section } from "@/components/layout";
import { projects } from "@/constants/projects";

import NotFound from "./NotFound";

export default function ProjectDetails() {
  const { id } = useParams();
  const project = projects.find((item) => item.id === id);

  if (!project) return <NotFound />;

  return (
    <Section variant="light">
      <Container>
        <h1 className="text-4xl font-bold">{project.title}</h1>
      </Container>
    </Section>
  );
}
