import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { Link } from "react-router-dom";

import { revealOnScroll } from "@/components/animations/revealOnScroll";
import { Container, Section } from "@/components/layout";
import { Button, Icon } from "@/components/ui";

type SectionCTAProps = {
  title: string;
  description: string;
  label: string;
  background?: "paper" | "white";
} & ({ to: string; href?: never } | { href: string; to?: never });

export default function SectionCTA({
  title,
  description,
  label,
  background = "paper",
  to,
  href,
}: SectionCTAProps) {
  const arrow = <Icon svg={ArrowUpRightIcon} />;

  return (
    <Section
      variant={background === "white" ? "default" : "light"}
      spacing="none"
      className="border-t border-[#e3e0da] py-13.5 editorial-mobile:py-19"
    >
      <Container {...revealOnScroll("cta")} className="flex flex-col items-start gap-4.25 editorial-mobile:flex-row editorial-mobile:items-center editorial-mobile:justify-between editorial-mobile:gap-11">
        <div>
          <h2 className="mb-4 text-[clamp(36px,5vw,66px)] leading-heading font-bold tracking-editorial">
            {title}
          </h2>
          <p className="max-w-165 text-muted">{description}</p>
        </div>
        {href !== undefined ? (
          <Button as="a" href={href} rightIcon={arrow}>
            {label}
          </Button>
        ) : (
          <Button as={Link} to={to} rightIcon={arrow}>
            {label}
          </Button>
        )}
      </Container>
    </Section>
  );
}
