import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { ClockIcon } from "@phosphor-icons/react/dist/csr/Clock";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/csr/EnvelopeSimple";
import { GlobeIcon } from "@phosphor-icons/react/dist/csr/Globe";
import { LinkedinLogoIcon } from "@phosphor-icons/react/dist/csr/LinkedinLogo";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/csr/WhatsappLogo";

import { contacts } from "@/constants/site";

import { revealOnScroll } from "@/components/animations/revealOnScroll";
import { Container, Section } from "@/components/layout";
import Portrait from "@/components/sections/Portrait";
import ResumeLink from "@/components/sections/ResumeLink";
import { Button, Icon } from "@/components/ui";
import TextLink from "@/components/ui/TextLink";

const channels = [
  {
    name: "WhatsApp",
    icon: WhatsappLogoIcon,
    description:
      "Para conversar sobre projetos, serviços e novas oportunidades.",
    detail: "(11) 92830-3247",
    href: contacts.whatsapp,
    label: "Conversar",
    primary: true,
  },
  {
    name: "E-mail",
    icon: EnvelopeSimpleIcon,
    description:
      "Para propostas, oportunidades profissionais e contatos comerciais.",
    detail: contacts.email.replace("mailto:", ""),
    href: contacts.email,
    label: "Enviar e-mail",
  },
  {
    name: "LinkedIn",
    icon: LinkedinLogoIcon,
    description: "Conecte-se comigo e acompanhe minha trajetória profissional.",
    href: contacts.linkedin,
    label: "Acessar",
  },
];

export default function Contact() {
  return (
    <div className="page-entry">
      <Section variant="light">
        <Container className="grid items-start gap-8.5 editorial-mobile:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] editorial-mobile:gap-9 editorial-desktop:gap-17.5">
          <div className="intro-copy">
            <h1 className="mb-6 text-[clamp(50px,6.6vw,100px)] leading-heading font-bold tracking-editorial">
              Vamos <em className="text-editorial">conversar.</em>
            </h1>
            <p className="mb-5 text-lg leading-lead text-muted editorial-mobile:text-xl">
              Seja para desenvolver um projeto, colaborar em um time ou
              conversar sobre novas possibilidades, estou aberto a conhecer sua
              ideia.
            </p>
            <p className="mb-5 text-muted">
              Escolha o canal de contato que for mais conveniente para você.
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 text-xs leading-copy text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Icon svg={GlobeIcon} size="sm" color="brand" /> Atendimento
                online
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon svg={ClockIcon} size="sm" color="brand" /> 9h às 18h
              </span>
            </div>
          </div>
          <ul
            aria-label="Canais de contato"
            role="list"
            className="border-t border-line"
          >
            {channels.map(
              ({ name, icon, description, detail, href, label, primary }) => (
                <li
                  key={name}
                  {...revealOnScroll("row")}
                  className="contact-channel grid grid-cols-[36px_minmax(0,1fr)] items-center gap-2.5 border-b border-line py-6 editorial-mobile:grid-cols-[42px_minmax(0,1fr)_9rem] editorial-mobile:gap-4.5"
                >
                  <span className="grid size-9 place-items-center rounded bg-mist text-action editorial-mobile:size-10.5">
                    <Icon svg={icon} size="lg" />
                  </span>
                  <div>
                    <h2 className="mb-1 text-[22px] leading-heading font-bold tracking-editorial editorial-mobile:text-2xl">
                      {name}
                    </h2>
                    <p className="text-sm leading-copy text-muted">
                      {description}
                    </p>
                    {detail && (
                      <p className="text-sm leading-copy font-bold wrap-anywhere text-muted">
                        {detail}
                      </p>
                    )}
                  </div>
                  <Button
                    as="a"
                    href={href}
                    variant={primary ? "default" : "secondary"}
                    aria-label={
                      name === "E-mail" ? label : `${label} no ${name}`
                    }
                    rightIcon={<Icon svg={ArrowUpRightIcon} />}
                    className="col-start-2 min-h-11 w-36 max-w-full justify-between gap-2 justify-self-start px-3 py-2.5 editorial-mobile:col-start-auto"
                  >
                    {label}
                  </Button>
                </li>
              ),
            )}
          </ul>
        </Container>
      </Section>
      <Section className="border-t border-line">
        <Container className="grid items-center gap-8.5 editorial-mobile:grid-cols-2 editorial-mobile:gap-9.5 editorial-desktop:gap-18">
          <div>
            <h2 {...revealOnScroll("heading")} className="section-title mb-4.5">
              Conheça mais sobre meu trabalho.
            </h2>
            <p className="text-muted">
              Explore meus projetos, códigos-fonte disponíveis e trajetória
              profissional.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6.5 gap-y-3">
              <TextLink href={contacts.github}>Acessar GitHub</TextLink>
              <ResumeLink />
            </div>
          </div>
          <Portrait variant="contact" />
        </Container>
      </Section>
    </div>
  );
}
