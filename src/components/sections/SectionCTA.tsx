import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { Button, Icon } from "@/components/ui";
import { Container, Section } from "@/components/layout";

type SectionCTAProps = {
  title: string;
  description: string;
  label: string;
} & (
  | { to: string; href?: never }
  | { href: string; to?: never }
);

export default function SectionCTA({ title, description, label, to, href }: SectionCTAProps) {
  const arrow = <Icon svg={ArrowUpRightIcon} />;

  return (
    <Section variant="light" spacing="none" className="border-t border-[#e3e0da] py-[54px] editorial-mobile:py-[76px]">
      <Container className="flex flex-col items-start gap-[17px] editorial-mobile:flex-row editorial-mobile:items-center editorial-mobile:justify-between editorial-mobile:gap-11">
        <div>
          <h2 className="mb-3 text-[clamp(36px,5vw,66px)] leading-[1.08] font-bold tracking-[-0.055em]">{title}</h2>
          <p className="max-w-[660px] text-muted">{description}</p>
        </div>
        {href !== undefined
          ? <Button as="a" href={href} rightIcon={arrow}>{label}</Button>
          : <Button as={Link} to={to} rightIcon={arrow}>{label}</Button>}
      </Container>
    </Section>
  );
}
