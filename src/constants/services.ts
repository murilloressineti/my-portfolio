import { InstitutionalWebsite, LandingPage } from "@/assets/images/services";

import { contacts } from "./site";

export const quoteMessage =
  "Olá, Murillo! Conheci seu trabalho pelo portfólio e gostaria de conversar sobre o desenvolvimento de um site para meu negócio.";

export function quoteUrl(message = quoteMessage) {
  return `${contacts.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const solutions = [
  {
    title: "Site institucional",
    illustration: InstitutionalWebsite,
    description: "Apresente sua empresa, seus produtos ou serviços e sua história em um ambiente digital profissional, facilitando o acesso às informações e aos canais de contato.",
    examples: ["Pequenas empresas", "Profissionais autônomos", "Prestadores de serviços"],
  },
  {
    title: "Landing page",
    illustration: LandingPage,
    description: "Uma página direcionada a um objetivo específico, como apresentar um serviço, divulgar uma oferta ou incentivar o visitante a entrar em contato.",
    examples: ["Campanhas", "Divulgação de serviços", "Captação de contatos"],
  },
];

export const benefits = [
  {
    title: "Personalização",
    description: "Cada site é pensado de acordo com a identidade, os objetivos e as necessidades do negócio.",
  },
  {
    title: "Responsividade",
    description: "Desenvolvimento adaptado à navegação em computadores, tablets e celulares.",
  },
  {
    title: "Processo organizado",
    description: "Etapas definidas para facilitar o alinhamento e o acompanhamento do projeto.",
  },
  {
    title: "Atendimento direto",
    description: "Comunicação com o profissional responsável pelo desenvolvimento do seu site.",
  },
];

export const process = [
  {
    title: "Alinhamento inicial",
    description: "Conversamos sobre seu negócio, seus objetivos e as necessidades do projeto para definir a solução mais adequada.",
  },
  {
    title: "Estrutura e conteúdo",
    description: "Organizo as informações e defino a estrutura do site com base nas necessidades identificadas.",
  },
  {
    title: "Design personalizado",
    description: "Desenvolvo a proposta visual considerando a identidade, a personalidade e o posicionamento do seu negócio.",
  },
  {
    title: "Desenvolvimento",
    description: "Transformo a proposta aprovada em um site funcional, responsivo e preparado para publicação.",
  },
  {
    title: "Revisão e publicação",
    description: "Realizo a revisão final, os ajustes previstos e a publicação conforme as condições contratadas.",
  },
];

export const faq = [
  {
    title: "O site será personalizado para meu negócio?",
    description: "Sim. A estrutura, a identidade visual e os conteúdos são definidos considerando as características e os objetivos de cada projeto.",
  },
  {
    title: "Meu site funcionará no celular?",
    description: "Sim. O desenvolvimento considera a adaptação das páginas para computadores, tablets e celulares.",
  },
  {
    title: "Quanto tempo leva para desenvolver um site?",
    description: "O prazo depende do plano, da complexidade e da disponibilidade das informações. A previsão de entrega será definida na proposta comercial.",
  },
  {
    title: "Preciso contratar um domínio e uma hospedagem?",
    description: "Sim. O domínio é o endereço do site e a hospedagem permite que ele fique disponível online. As condições e custos são tratados durante a contratação.",
  },
  {
    title: "Como funciona o pagamento?",
    description: "As condições são definidas na proposta comercial e formalizadas antes do início do desenvolvimento.",
  },
  {
    title: "Posso solicitar alterações durante o desenvolvimento?",
    description: "Sim. As etapas de revisão e as condições para ajustes são estabelecidas de acordo com o plano contratado.",
  },
  {
    title: "Existe atendimento após a publicação?",
    description: "As condições de suporte pós-entrega são estabelecidas na contratação, considerando o escopo e o plano escolhido.",
  },
];

interface Plan {
  title: "Essencial" | "Profissional" | "Personalizado";
  price: string;
  description: string;
  features: string[];
  action: string;
  recommended?: boolean;
  startingAt?: boolean;
}

export const plans: Plan[] = [
  {
    title: "Essencial",
    price: "R$ 497",
    description: "Para quem deseja iniciar sua presença digital com um site objetivo e profissional.",
    features: [
      "Estrutura simplificada",
      "Apresentação do negócio",
      "Design responsivo",
      "Canal de contato",
    ],
    action: "Solicitar orçamento",
  },
  {
    title: "Profissional",
    price: "R$ 897",
    description: "Para negócios que desejam uma presença digital mais completa e personalizada.",
    features: [
      "Estrutura de conteúdo ampliada",
      "Identidade visual personalizada",
      "Design responsivo",
      "Interações conforme o projeto",
    ],
    action: "Solicitar orçamento",
    recommended: true,
  },
  {
    title: "Personalizado",
    price: "R$ 1.500",
    description: "Para projetos que possuem necessidades específicas e exigem uma solução sob medida.",
    features: [
      "Escopo definido individualmente",
      "Estrutura personalizada",
      "Funcionalidades conforme necessidade",
    ],
    action: "Conversar sobre meu projeto",
    startingAt: true,
  },
];
