
import * as Images from "@/assets/images/projects";

export type Technology =
  | "React"
  | "TypeScript"
  | "Node.js"
  | "PostgreSQL"
  | "Tailwind CSS"
  | "Axios"
  | "HTML"
  | "CSS"
  | "JavaScript";

interface ProjectBase {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  cover: {
    mobile: string;
    alt: string;
  };
  thumbnail: {
    desktop: string;
    mobile: string;
    color: string;
    desktopRatio?: number;
    mobileRatio?: number;
    desktopPosition?: string;
    mobilePosition?: string;
  };
  kind: string;
  githubUrl: string;
  deployUrl: string;
  techs: Technology[];
  context: string;
  role: string;
  stack: string;
}

export type Project = ProjectBase &
  (
    | { category: "aplicacoes"; features: string[]; learning: string }
    | { category: "sites"; objective: string; solution: string }
  );

export const projects: Project[] = [
  {
    id: "help-desk",
    title: "Help Desk",
    description:
      "Sistema de gerenciamento de chamados, com diferentes perfis de usuários e regras de atendimento.",
    kind: "Sistema Full-stack",
    category: "aplicacoes",
    imageSrc: Images.HelpDesk,
    thumbnail: {
      desktop: Images.HelpDeskDesktop,
      mobile: Images.HelpDeskMobile,
      color: "#25314b",
      desktopRatio: 5464 / 3072,
    },
    cover: {
      mobile: Images.HelpDeskDetailMobile,
      alt: "Painel de chamados com clientes, serviços e status",
    },
    githubUrl:
      "https://github.com/murilloressineti/full-stack-rocketseat/tree/main/help-desk",
    deployUrl: "https://webhelpdesk.vercel.app/",
    techs: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    context:
      "Sistema desenvolvido como projeto de conclusão da formação Full Stack da Rocketseat, simulando uma plataforma de suporte técnico. A aplicação centraliza o gerenciamento de chamados, serviços e usuários, organizando o fluxo de atendimento entre administradores, técnicos e clientes, com funcionalidades e permissões específicas para cada perfil.",
    features: [
      "Autenticação com JWT e controle de acesso por perfil",
      "Gerenciamento de clientes, técnicos e serviços",
      "Abertura, acompanhamento e atualização de chamados",
      "Gerenciamento de status e serviços adicionais",
      "Configuração da disponibilidade dos técnicos",
      "Edição de perfil, avatar e alteração de senha",
    ],
    role:
      "Desenvolvi o Front-end e o Back-end da aplicação, integrando interfaces em React e TypeScript a uma API REST construída com Node.js e Express. Implementei os fluxos de autenticação, as permissões de acesso, as regras de negócio e a persistência dos dados com Prisma e PostgreSQL, organizando o código em componentes e módulos com responsabilidades específicas.",
    stack:
      "React, TypeScript, Vite, Tailwind CSS, React Hook Form, Node.js, Express, Prisma ORM, PostgreSQL, Zod e JWT.",
    learning:
      "Os principais desafios envolveram a modelagem dos relacionamentos entre as entidades, a implementação de permissões para diferentes perfis e a integração entre as camadas da aplicação. O projeto consolidou meus conhecimentos em desenvolvimento Full Stack, arquitetura de software, autenticação e organização de regras de negócio interdependentes.",
  },
  {
    id: "refund",
    title: "Refund",
    description:
      "Aplicação web para gerenciamento de solicitações de reembolso, integrada a uma API.",
    kind: "Aplicação Front-end",
    category: "aplicacoes",
    imageSrc: Images.Refund,
    thumbnail: {
      desktop: Images.RefundDesktop,
      mobile: Images.RefundMobile,
      color: "#c9ded4",
      mobileRatio: 2000 / 3000,
    },
    cover: {
      mobile: Images.RefundDetailMobile,
      alt: "Lista de solicitações de reembolso com busca e valores",
    },
    githubUrl:
      "https://github.com/murilloressineti/react-rocketseat/tree/main/refund-system-web",
    deployUrl: "https://refundsystemweb.vercel.app/",
    techs: ["React", "TypeScript", "Tailwind CSS", "Axios"],
    context:
      "Aplicação web desenvolvida como projeto de formação para centralizar solicitações de reembolso. A plataforma permite registrar despesas, anexar comprovantes e consultar solicitações, organizando as informações em uma interface integrada a uma API REST.",
    features: [
      "Autenticação de usuários",
      "Cadastro e consulta de solicitações de reembolso",
      "Formulários com validação de dados",
      "Upload de comprovantes de despesas",
      "Busca, filtros e paginação de solicitações",
      "Integração com API REST e feedback das operações",
    ],
    role:
      "Desenvolvi o Front-end em React e TypeScript, estruturando páginas, componentes reutilizáveis e formulários a partir do design proposto. Integrei a interface à API disponibilizada pela Rocketseat, utilizando Axios para as requisições e React Hook Form e Zod para o gerenciamento e a validação dos formulários.",
    stack:
      "React, TypeScript, Vite, Tailwind CSS, Tailwind Variants, Axios, React Hook Form e Zod.",
    learning:
      "Os principais desafios estiveram na integração das operações da API, no tratamento de requisições assíncronas e na sincronização dos dados com a interface. Aprofundei meus conhecimentos em consumo de APIs, gerenciamento de estados de carregamento e erro, componentização e construção de interfaces consistentes e reutilizáveis.",
  },
  {
    id: "verduras-guimaraes",
    title: "Verduras Guimarães",
    description:
      "Site institucional desenvolvido para apresentar a empresa e sua atuação no setor de hortifrúti.",
    kind: "Site institucional",
    category: "sites",
    imageSrc: Images.VerdurasGuimaraes,
    thumbnail: {
      desktop: Images.VerdurasGuimaraesDesktop,
      mobile: Images.VerdurasGuimaraesMobile,
      color: "#bfcfb0",
    },
    cover: {
      mobile: Images.VerdurasGuimaraesDetailMobile,
      alt: "Página inicial com a produção de verduras e contato por WhatsApp",
    },
    githubUrl: "https://github.com/murilloressineti/verduras-guimaraes",
    deployUrl: "https://verdurasguimaraes.com.br/",
    techs: ["React", "TypeScript", "Tailwind CSS"],
    context:
      "Projeto comercial desenvolvido para a Verduras Guimarães, empresa com mais de três décadas de atuação na produção e comercialização de verduras. O trabalho envolveu a construção de uma presença digital que representasse a identidade da empresa e comunicasse sua experiência no setor de hortifrúti.",
    objective:
      "Apresentar a história, a estrutura produtiva e os diferenciais da empresa por meio de um site profissional, fortalecendo sua presença digital e facilitando o contato de potenciais clientes e parceiros comerciais.",
    solution:
      "Desenvolvimento de um site institucional responsivo, com navegação entre seções, animações e acesso direto ao WhatsApp. A solução contempla uma estrutura visual alinhada à identidade da empresa, configurações de SEO e publicação em domínio próprio, priorizando clareza das informações e qualidade da experiência de navegação.",
    role:
      "Conduzi o projeto de desenvolvimento web desde o alinhamento das necessidades do cliente até a publicação, em colaboração com uma profissional de design. Fui responsável pela implementação da interface, componentização, responsividade, animações, ajustes solicitados pelo cliente e configuração do domínio e da hospedagem no Cloudflare.",
    stack:
      "React, TypeScript, Vite, Tailwind CSS, Tailwind Variants, Framer Motion, Figma e Cloudflare.",
  },
  {
    id: "dsr-grafica",
    title: "D.S.R. Gráfica",
    description:
      "Site profissional para apresentação de soluções e serviços gráficos.",
    kind: "Site institucional",
    category: "sites",
    imageSrc: Images.DSRGrafica,
    thumbnail: {
      desktop: Images.DSRGraficaDesktop,
      mobile: Images.DSRGraficaMobile,
      color: "#c0dce9",
    },
    cover: {
      mobile: Images.DSRGraficaDetailMobile,
      alt: "Página da gráfica com materiais impressos e acesso ao orçamento",
    },
    githubUrl: "https://github.com/murilloressineti/dsr-grafica-2.0",
    deployUrl: "https://dsrgrafica.com.br/",
    techs: ["React", "TypeScript", "Tailwind CSS"],
    context:
      "Projeto desenvolvido para a D.S.R. Gráfica, empresa com mais de 40 anos de atuação no segmento gráfico. A proposta foi traduzir sua experiência de mercado e variedade de serviços em uma presença digital profissional, moderna e alinhada à sua identidade visual.",
    objective:
      "Apresentar as soluções gráficas da empresa de maneira clara e acessível, facilitar a consulta aos serviços disponíveis e aproximar potenciais clientes dos canais de atendimento e solicitação de orçamento.",
    solution:
      "Desenvolvimento de um site institucional responsivo, com apresentação organizada dos serviços, animações, elementos visuais personalizados e chamadas direcionadas ao contato comercial. A solução foi publicada em domínio próprio, preservando a identidade da marca e a experiência proposta no design.",
    role:
      "Fui responsável pela implementação do layout desenvolvido em Figma, em colaboração com uma profissional de design. Estruturei a interface em componentes reutilizáveis e variantes de estilo, implementei animações e interações responsivas e conduzi a configuração do domínio e a publicação do site em produção.",
    stack:
      "React, TypeScript, Vite, Tailwind CSS, Class Variance Authority, Framer Motion e Figma.",
  },
  {
    id: "hair-day",
    title: "Hair Day",
    description: "Aplicação web para organização de agendamentos de serviços.",
    kind: "Aplicação Front-end",
    category: "aplicacoes",
    imageSrc: Images.HairDay,
    thumbnail: {
      desktop: Images.HairDayDesktop,
      mobile: Images.HairDayMobile,
      color: "#d8c493",
      desktopRatio: 1.65,
    },
    cover: {
      mobile: Images.HairDayDetailMobile,
      alt: "Formulário de agendamento e horários de atendimento do Hair Day",
    },
    githubUrl:
      "https://github.com/murilloressineti/react-rocketseat/tree/main/hair-day",
    deployUrl: "https://apphairday.vercel.app/",
    techs: ["React", "TypeScript", "Tailwind CSS"],
    context:
      "Aplicação web desenvolvida como projeto de formação para organizar a rotina de agendamentos de um estabelecimento de serviços. A interface permite cadastrar clientes, selecionar horários disponíveis e visualizar os atendimentos de forma organizada ao longo do dia.",
    features: [
      "Cadastro de agendamentos",
      "Seleção de datas e horários disponíveis",
      "Consulta dos atendimentos por data",
      "Organização da agenda por períodos do dia",
      "Atualização dinâmica da interface",
    ],
    role:
      "Desenvolvi a aplicação em React e TypeScript, estruturando o fluxo de cadastro e visualização dos agendamentos. Organizei a interface em componentes reutilizáveis, separando responsabilidades entre formulários, gerenciamento de estado e regras de disponibilidade dos horários.",
    stack: "React, TypeScript, Vite e Tailwind CSS.",
    learning:
      "O principal desafio foi manter os dados dos agendamentos sincronizados com a interface a partir das interações do usuário. O projeto reforçou meus conhecimentos em gerenciamento de estado, componentização, manipulação de datas e horários e separação de responsabilidades em aplicações React.",
  },
  {
    id: "agenda-petshop",
    title: "Agenda Petshop",
    description:
      "Aplicação para gerenciamento de agendamentos de serviços para pets.",
    kind: "Aplicação Front-end",
    category: "aplicacoes",
    imageSrc: Images.AgendaPet,
    thumbnail: {
      desktop: Images.AgendaPetDesktop,
      mobile: Images.AgendaPetMobile,
      color: "#cfc7e4",
      desktopRatio: 1.65,
      mobileRatio: 938 / 1493,
      desktopPosition: "center",
    },
    cover: {
      mobile: Images.AgendaPetDetailMobile,
      alt: "Agenda de serviços para pets organizada por período do dia",
    },
    githubUrl:
      "https://github.com/murilloressineti/full-stack-rocketseat/tree/main/javascript/desafios/agendamento-petshop",
    deployUrl: "https://agendapet.netlify.app/",
    techs: ["HTML", "CSS", "JavaScript"],
    context:
      "Aplicação web desenvolvida como projeto de formação para organizar agendamentos de serviços em petshops. A proposta foi construir uma interface interativa para cadastrar atendimentos, controlar horários disponíveis e distribuir os agendamentos entre os diferentes períodos do dia, utilizando JavaScript sem frameworks.",
    features: [
      "Cadastro de clientes, pets e serviços",
      "Seleção de datas e horários de atendimento",
      "Controle de disponibilidade e conflitos de horários",
      "Validação de horários passados",
      "Organização automática dos atendimentos por período",
      "Atualização dinâmica dos agendamentos na interface",
    ],
    role:
      "Desenvolvi a interface e a lógica de agendamento utilizando HTML, CSS e JavaScript. Implementei as regras de disponibilidade, a manipulação de datas e horários com Day.js e a atualização dinâmica dos atendimentos por meio da manipulação do DOM, organizando o código em módulos e funções com responsabilidades específicas.",
    stack: "HTML, CSS, JavaScript e Day.js.",
    learning:
      "Os principais desafios envolveram o controle de horários disponíveis e a sincronização dos agendamentos com a interface sem abstrações de frameworks. O projeto fortaleceu meus fundamentos de JavaScript, manipulação do DOM, eventos e modularização, construindo uma base importante para minha evolução posterior com React.",
  },
];
