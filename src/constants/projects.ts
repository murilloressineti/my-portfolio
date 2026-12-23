import VerdurasCover from "@/assets/images/projects/covers/VerdurasGuimaraes.jpg";
import DSRGraficaMobile from "@/assets/images/projects/covers/DSRGraficaMobile.png";
import VerdurasGuimaraesMobile from "@/assets/images/projects/covers/VerdurasGuimaraesMobile.png";
import RefundMobile from "@/assets/images/projects/covers/RefundMobile.png";
import HelpDeskMobile from "@/assets/images/projects/covers/HelpDeskMobile.png";
import * as Images from "../assets/images/projects";

import HairDayMobile from "@/assets/images/projects/covers/HairDayMobile.png";
import AgendaPetMobile from "@/assets/images/projects/covers/AgendaPetMobile.png";

export type Technology =
  | "React" | "TypeScript" | "Node.js" | "PostgreSQL" | "Tailwind CSS"
  | "Axios" | "HTML" | "CSS" | "JavaScript";

interface ProjectBase {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  cover: {
    mobile: string;
    desktop?: string;
    alt: string;
  };
  kind: string;
  githubUrl: string;
  deployUrl: string;
  techs: Technology[];
  context: string;
  role: string;
  stack: string;
}

export type Project = ProjectBase & (
  | { category: "aplicacoes"; features: string[]; learning: string }
  | { category: "sites"; objective: string; solution: string }
);

export const projects: Project[] = [
  {
    id: "help-desk",
    title: "Help Desk",
    description:
      "Sistema de gerenciamento de chamados, com diferentes perfis de usuários e regras de atendimento.",
    kind: "Projeto de formação · Full Stack",
    category: "aplicacoes",
    imageSrc: Images.HelpDesk,
    cover: {
      mobile: HelpDeskMobile,
      alt: "Painel de chamados com clientes, serviços e status",
    },
    githubUrl:
      "https://github.com/murilloressineti/full-stack-rocketseat/tree/main/help-desk",
    deployUrl: "https://webhelpdesk.vercel.app/",
    techs: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    context:
      "Aplicação Full Stack que simula o funcionamento de uma plataforma de suporte técnico, permitindo a organização de chamados, serviços e diferentes perfis de usuários.",
    features: [
      "Autenticação de usuários",
      "Gerenciamento de clientes e técnicos",
      "Abertura e acompanhamento de chamados",
      "Gerenciamento de serviços e status",
      "Configuração da disponibilidade dos técnicos",
    ],
    role:
      "Atuei no desenvolvimento do Front-end e do Back-end, trabalhando na construção das interfaces, regras de negócio, comunicação com a API e persistência dos dados.",
    stack:
      "React, TypeScript, Vite, Tailwind CSS, Node.js, Express, Prisma, PostgreSQL e JWT.",
    learning:
      "O desenvolvimento permitiu aprofundar meus conhecimentos na integração entre Front-end e Back-end, no gerenciamento de diferentes perfis e na construção de aplicações com regras de negócio interdependentes.",
  },
  {
    id: "refund",
    title: "Refund",
    description:
      "Aplicação web para gerenciamento de solicitações de reembolso, integrada a uma API.",
    kind: "Projeto de formação · Front-end",
    category: "aplicacoes",
    imageSrc: Images.Refund,
    cover: {
      mobile: RefundMobile,
      alt: "Lista de solicitações de reembolso com busca e valores",
    },
    githubUrl:
      "https://github.com/murilloressineti/react-rocketseat/tree/main/refund-system-web",
    deployUrl: "https://refundsystemweb.vercel.app/",
    techs: ["React", "TypeScript", "Tailwind CSS", "Axios"],
    context:
      "Aplicação web desenvolvida para organizar solicitações de reembolso, permitindo cadastrar, consultar e gerenciar registros de despesas.",
    features: [
      "Criação e consulta de solicitações",
      "Envio de comprovantes",
      "Filtros e paginação",
      "Integração com API REST",
    ],
    role:
      "Desenvolvi a interface em React e TypeScript, integrando suas funcionalidades a uma API disponibilizada pela Rocketseat.",
    stack:
      "React, TypeScript, Tailwind CSS, Axios, React Hook Form e Zod.",
    learning:
      "Aprofundei a construção de componentes reutilizáveis, a organização da interface por meio de um design system e a integração de funcionalidades com uma API.",
  },
  {
    id: "verduras-guimaraes",
    title: "Verduras Guimarães",
    description:
      "Site institucional desenvolvido para apresentar a empresa e sua atuação no setor de hortifrúti.",
    kind: "Projeto real · Site institucional",
    category: "sites",
    imageSrc: Images.VerdurasGuimaraes,
    cover: {
      desktop: VerdurasCover,
      mobile: VerdurasGuimaraesMobile,
      alt: "Página inicial com a produção de verduras e contato por WhatsApp",
    },
    githubUrl:
      "https://github.com/murilloressineti/verduras-guimaraes",
    deployUrl: "https://verdurasguimaraes.com.br/",
    techs: ["React", "TypeScript", "Tailwind CSS"],
    context:
      "Projeto desenvolvido para a Verduras Guimarães, empresa do segmento de hortifrúti.",
    objective:
      "Criar uma presença digital profissional que apresentasse a empresa e facilitasse o acesso às informações sobre sua atuação.",
    solution:
      "Desenvolvimento de um site institucional alinhado à identidade visual da empresa, com organização dos conteúdos e adaptação da experiência para diferentes dispositivos.",
    role:
      "Fui responsável pela condução do projeto de desenvolvimento web, desde o alinhamento das necessidades do cliente até a implementação do site, em colaboração com uma profissional de design.",
    stack:
      "React, TypeScript e Tailwind CSS.",
  },
  {
    id: "dsr-grafica",
    title: "D.S.R. Gráfica",
    description:
      "Site profissional para apresentação de soluções e serviços gráficos.",
    kind: "Projeto real · Site institucional",
    category: "sites",
    imageSrc: Images.DSRGrafica,
    cover: {
      mobile: DSRGraficaMobile,
      alt: "Página da gráfica com materiais impressos e acesso ao orçamento",
    },
    githubUrl:
      "https://github.com/murilloressineti/dsr-grafica-2.0",
    deployUrl: "https://dsrgrafica.com.br/",
    techs: ["React", "TypeScript", "Tailwind CSS"],
    context:
      "Projeto desenvolvido para apresentar a D.S.R. Gráfica e seus serviços por meio de uma presença digital profissional.",
    objective:
      "Apresentar os serviços da gráfica e facilitar o acesso às informações e aos canais de contato.",
    solution:
      "Desenvolvimento de um site responsivo, alinhado à identidade da empresa e direcionado à apresentação de suas soluções e canais de contato.",
    role:
      "Trabalhei no desenvolvimento e na publicação do site, transformando as necessidades da empresa e sua identidade visual em uma experiência web funcional, com participação de uma profissional de design.",
    stack:
      "React, TypeScript, Vite e Tailwind CSS.",
  },
  {
    id: "hair-day",
    title: "Hair Day",
    description:
      "Aplicação web para organização de agendamentos de serviços.",
    kind: "Projeto de formação",
    category: "aplicacoes",
    imageSrc: Images.HairDay,
    cover: {
      mobile: HairDayMobile,
      alt: "Formulário de agendamento e horários de atendimento do Hair Day",
    },
    githubUrl:
      "https://github.com/murilloressineti/react-rocketseat/tree/main/hair-day",
    deployUrl: "https://apphairday.vercel.app/",
    techs: ["React", "TypeScript", "Tailwind CSS"],
    context:
      "Aplicação para organizar a agenda de serviços, clientes e horários disponíveis ao longo do dia.",
    features: [
      "Agendamento de serviços",
      "Seleção de data e horário",
      "Organização da agenda por períodos",
    ],
    role:
      "Desenvolvi a interface web com React e TypeScript, utilizando componentes e formulários.",
    stack:
      "React, TypeScript e Tailwind CSS.",
    learning:
      "Prática de componentização, organização de formulários e tratamento da agenda.",
  },
  {
    id: "agenda-petshop",
    title: "Agenda Petshop",
    description:
      "Aplicação para gerenciamento de agendamentos de serviços para pets.",
    kind: "Projeto de formação",
    category: "aplicacoes",
    imageSrc: Images.AgendaPet,
    cover: {
      mobile: AgendaPetMobile,
      alt: "Agenda de serviços para pets organizada por período do dia",
    },
    githubUrl:
      "https://github.com/murilloressineti/full-stack-rocketseat/tree/main/javascript/desafios/agendamento-petshop",
    deployUrl: "https://agendapet.netlify.app/",
    techs: ["HTML", "CSS", "JavaScript"],
    context:
      "Aplicação web para organizar agendamentos de serviços de petshop.",
    features: [
      "Cadastro de agendamentos",
      "Controle de horários",
      "Organização de atendimentos por período do dia",
    ],
    role:
      "Desenvolvi a aplicação web utilizando HTML, CSS e JavaScript.",
    stack:
      "HTML, CSS e JavaScript.",
    learning:
      "Prática de fundamentos web e organização das informações da agenda.",
  },
];
