import { EnvelopeSimpleIcon, GithubLogoIcon, LinkedinLogoIcon, WhatsappLogoIcon } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { contacts, navigation } from "@/constants/site";
import { Icon } from "@/components/ui";
import Brand from "./Brand";
import Container from "./Container";

const channels = [
  { label: "LinkedIn", icon: LinkedinLogoIcon, href: contacts.linkedin },
  { label: "GitHub", icon: GithubLogoIcon, href: contacts.github },
  { label: "WhatsApp", icon: WhatsappLogoIcon, href: contacts.whatsapp },
  { label: "E-mail", icon: EnvelopeSimpleIcon, href: contacts.email },
];

const linkStyle = "flex min-h-6 w-fit items-center gap-1.5 text-footer-muted underline-offset-4 transition-colors hover:text-white hover:underline motion-reduce:transition-none";

export default function Footer() {
  return (
    <footer className="bg-ink pt-11 pb-6 text-paper">
      <Container>
        <div className="mb-[38px] grid grid-cols-2 gap-6 text-sm leading-[1.65] editorial-mobile:grid-cols-[1.3fr_.8fr_.8fr] editorial-mobile:gap-12">
          <div className="max-editorial-mobile:col-span-full">
            <Brand inverted />
            <p className="mt-3.5 text-footer-description">Desenvolvedor de software.<br />Aplicações, sistemas e experiências web.</p>
          </div>
          <nav aria-label="Rodapé" className="flex flex-col gap-2.5">
            <strong className="mb-0.5">Navegação</strong>
            {navigation.slice(1).map(({ label, to }) => <Link key={to} to={to} className={linkStyle}>{label}</Link>)}
          </nav>
          <div className="flex flex-col gap-2.5">
            <strong className="mb-0.5">Conecte-se</strong>
            {channels.map(({ label, href, icon }) => (
              <a key={href} href={href} className={linkStyle}>
                <Icon svg={icon} size="sm" />{label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-footer-line pt-[19px] text-xs leading-[1.65] text-footer-bottom">
          <span>© {new Date().getFullYear()} Murillo Ressineti. Todos os direitos reservados.</span>
          <span>Guarulhos, SP · Atendimento online</span>
        </div>
      </Container>
    </footer>
  );
}
