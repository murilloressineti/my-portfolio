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
    description:
      "Apresente sua empresa, seus produtos ou serviços e sua história em um ambiente digital profissional, facilitando o acesso às informações e aos canais de contato.",
    examples: [
      "Empresas",
      "Profissionais autônomos",
      "Prestadores de serviços",
    ],
  },
  {
    title: "Landing page",
    illustration: LandingPage,
    description:
      "Uma página direcionada a um objetivo específico, como apresentar um serviço, divulgar uma oferta ou incentivar o visitante a entrar em contato.",
    examples: ["Campanhas", "Divulgação de serviços", "Captação de contatos"],
  },
];

export const benefits = [
  {
    title: "Personalização",
    description:
      "Cada site é pensado de acordo com a identidade, os objetivos e as necessidades do negócio.",
  },
  {
    title: "Responsividade",
    description:
      "Desenvolvimento adaptado à navegação em computadores, tablets e celulares.",
  },
  {
    title: "Processo organizado",
    description:
      "Etapas definidas para facilitar o alinhamento e o acompanhamento do projeto.",
  },
  {
    title: "Atendimento direto",
    description:
      "Comunicação com o profissional responsável pelo desenvolvimento do seu site.",
  },
];

export const process = [
  {
    title: "Alinhamento inicial",
    description:
      "Conversamos sobre seu negócio, seus objetivos e as necessidades do projeto para definir a solução mais adequada.",
  },
  {
    title: "Estrutura e conteúdo",
    description:
      "Organizo as informações e defino a estrutura do site com base nas necessidades identificadas.",
  },
  {
    title: "Design personalizado",
    description:
      "Desenvolvo a proposta visual considerando a identidade, a personalidade e o posicionamento do seu negócio.",
  },
  {
    title: "Desenvolvimento",
    description:
      "Transformo a proposta aprovada em um site funcional, responsivo e preparado para publicação.",
  },
  {
    title: "Revisão e publicação",
    description:
      "Realizo a revisão final, os ajustes previstos e a publicação conforme as condições contratadas.",
  },
];

export const faq = [
  {
    title: "O site será personalizado para meu negócio?",
    description:
      "Sim. Cada projeto é desenvolvido considerando a identidade visual, os objetivos e as necessidades do seu negócio, respeitando as características do plano contratado.",
  },
  {
    title: "Meu site funcionará no celular?",
    description:
      "Sim. Todos os sites são desenvolvidos com design responsivo, adaptando-se a computadores, tablets e celulares.",
  },
  {
    title: "Quanto tempo leva para desenvolver um site?",
    description:
      "O prazo estimado é de 3 a 5 dias úteis para o plano Essencial, de 5 a 7 dias úteis para o Profissional e a partir de 10 dias úteis para projetos personalizados. A contagem começa após a confirmação do pagamento inicial e o recebimento dos materiais necessários.",
  },
  {
    title: "Preciso contratar um domínio e uma hospedagem?",
    description:
      "Sim. O domínio é o endereço do seu site na internet e costuma custar cerca de R$ 50 por ano para endereços .com.br. A hospedagem é o serviço que mantém o site disponível online. Para sites institucionais e landing pages, geralmente é possível utilizar soluções gratuitas de hospedagem. Auxilio você na escolha e configuração desses serviços, e eventuais custos adicionais são informados antes da contratação.",
  },
  {
    title: "Como funciona o pagamento?",
    description:
      "O pagamento é realizado em duas etapas: 50% na contratação e 50% na entrega do projeto. O escopo, os valores e as condições são formalizados em uma proposta comercial antes do início do desenvolvimento.",
  },
  {
    title: "Posso solicitar alterações durante o desenvolvimento?",
    description:
      "Sim. O processo contempla etapas de revisão e alinhamento para garantir que o resultado esteja de acordo com o que foi definido. Alterações que ultrapassem o escopo contratado poderão ser orçadas separadamente.",
  },
  {
    title: "Existe atendimento após a publicação?",
    description:
      "Sim. Ofereço 30 dias de suporte após a publicação para correção de eventuais problemas relacionados ao desenvolvimento contratado. Atualizações de conteúdo, novas funcionalidades e serviços de manutenção podem ser contratados separadamente.",
  },
];

interface Plan {
  title: "Essencial" | "Profissional" | "Personalizado";
  price: string;
  deliveryEstimate: string;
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
    deliveryEstimate: "3–5 dias úteis",
    description:
      "Para quem deseja iniciar sua presença digital com um site objetivo e profissional.",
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
    deliveryEstimate: "5–7 dias úteis",
    description:
      "Para negócios que desejam uma presença digital mais completa e personalizada.",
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
    deliveryEstimate: "A partir de 10 dias úteis",
    description:
      "Para projetos que possuem necessidades específicas e exigem uma solução sob medida.",
    features: [
      "Escopo definido individualmente",
      "Estrutura personalizada",
      "Funcionalidades conforme necessidade",
    ],
    action: "Conversar sobre meu projeto",
    startingAt: true,
  },
];
