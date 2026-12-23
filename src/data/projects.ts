import type { Project, ProjectCategory } from "@/types/content";

/**
 * Project catalogue. Each entry becomes a card on the home page and a case study at
 * /[locale]/projects/[slug].
 *
 * Source: public repositories at https://github.com/RodrigoGSantos1. Everything below comes from
 * each repository's README, package.json and project structure; nothing is invented. Narrative
 * blocks (problem, context, challenge, solution, decisions) are optional and only filled in
 * when the repository documents them. No metrics are stored here on purpose.
 *
 * Interfaces are shown with generated mockups until real screenshots are added via `cover`.
 */
const GITHUB = "https://github.com/RodrigoGSantos1";

export const projects: Project[] = [
  {
    slug: "safebank",
    category: "mobile",
    placeholder: false,
    year: "2025",
    title: { pt: "SafeBank", en: "SafeBank" },
    summary: {
      pt: "App bancário em React Native e Expo, com login por e-mail e biometria, transferências, notificações push e tema claro/escuro.",
      en: "Banking app built with React Native and Expo, with email and biometric login, transfers, push notifications and a light/dark theme.",
    },
    role: {
      pt: "Projeto pessoal",
      en: "Personal project",
    },
    overview: {
      pt: "O SafeBank é um aplicativo bancário que reúne boas práticas de desenvolvimento mobile: autenticação segura, transações em tempo real, notificações push e uma interface responsiva. Foi construído com React Native, Expo, TypeScript e Firebase.",
      en: "SafeBank is a banking application that brings together modern mobile practices: secure authentication, real-time transactions, push notifications and a responsive interface. It is built with React Native, Expo, TypeScript and Firebase.",
    },
    features: {
      pt: [
        "Autenticação por e-mail e senha, com login biométrico (Face ID / Touch ID)",
        "Transferência de dinheiro entre usuários",
        "Notificações push para cada transação",
        "Tema claro e escuro",
        "Execução em iOS, Android e Web",
        "Build e publicação com EAS Build",
      ],
      en: [
        "Email and password authentication with biometric login (Face ID / Touch ID)",
        "Money transfers between users",
        "Push notifications for each transaction",
        "Light and dark theme",
        "Runs on iOS, Android and Web",
        "Build and release with EAS Build",
      ],
    },
    technologies: ["react-native", "typescript"],
    screenshots: [
      {
        src: "https://i.imgur.com/VNYfuKs.png",
        width: 410,
        height: 912,
        alt: {
          pt: "SafeBank: tela de login",
          en: "SafeBank: login screen",
        },
        caption: {
          pt: "Login com e-mail e senha",
          en: "Email and password login",
        },
      },
      {
        src: "https://i.imgur.com/itOlks6.png",
        width: 409,
        height: 912,
        alt: {
          pt: "SafeBank: autenticação biométrica",
          en: "SafeBank: biometric authentication",
        },
        caption: {
          pt: "Autenticação biométrica (Face ID / Touch ID)",
          en: "Biometric authentication (Face ID / Touch ID)",
        },
      },
      {
        src: "https://i.imgur.com/eTlwqLj.png",
        width: 407,
        height: 910,
        alt: {
          pt: "SafeBank: tela inicial com saldo e transações",
          en: "SafeBank: home screen with balance and transactions",
        },
        caption: {
          pt: "Início: saldo, ações rápidas e transações",
          en: "Home: balance, quick actions and transactions",
        },
      },
      {
        src: "https://i.imgur.com/bNPty7G.png",
        width: 409,
        height: 912,
        alt: {
          pt: "SafeBank: tela de transferência",
          en: "SafeBank: money transfer screen",
        },
        caption: {
          pt: "Transferência de dinheiro",
          en: "Money transfer",
        },
      },
      {
        src: "https://i.imgur.com/OHixTiC.png",
        width: 405,
        height: 909,
        alt: {
          pt: "SafeBank: configurações de notificações",
          en: "SafeBank: notification settings",
        },
        caption: {
          pt: "Configurações de notificações",
          en: "Notification settings",
        },
      },
      {
        src: "https://i.imgur.com/cVaEkN7.png",
        width: 409,
        height: 910,
        alt: {
          pt: "SafeBank: perfil do usuário",
          en: "SafeBank: user profile",
        },
        caption: {
          pt: "Perfil do usuário",
          en: "User profile",
        },
      },
    ],
    repoUrl: `${GITHUB}/SafeBank`,
    device: "phone",
    gallery: ["list", "form", "chart"],
  },
  {
    slug: "bancoxyz",
    category: "mobile",
    placeholder: false,
    year: "2025",
    title: { pt: "BancoXYZ", en: "BancoXYZ" },
    summary: {
      pt: "Aplicativo bancário móvel com React Native e Expo: login, saldo, transferências e histórico, com estado global e formulários validados.",
      en: "Mobile banking app with React Native and Expo: login, balance, transfers and history, with global state and validated forms.",
    },
    role: {
      pt: "Projeto pessoal",
      en: "Personal project",
    },
    overview: {
      pt: "O BancoXYZ é uma aplicação bancária móvel para gerenciamento de contas, transferências e operações financeiras. Usa React Native, Expo e TypeScript, com interface estilizada via NativeWind (Tailwind CSS para React Native).",
      en: "BancoXYZ is a mobile banking application for account management, transfers and financial operations. It uses React Native, Expo and TypeScript, with an interface styled through NativeWind (Tailwind CSS for React Native).",
    },
    decisions: {
      pt: [
        {
          title: "Navegação separada por contexto",
          body: "Navegadores distintos para fluxo autenticado, principal e raiz, com guards de rota, mantendo telas de login isoladas do app logado.",
        },
        {
          title: "Estado global e estado do servidor separados",
          body: "Redux Toolkit com Redux Persist para o estado do app, e React Query para dados que vêm da API.",
        },
        {
          title: "Formulários validados por esquema",
          body: "React Hook Form com Zod para validar entradas antes de chegar aos serviços.",
        },
        {
          title: "Camada de serviços com dados mock",
          body: "Serviços de autenticação, saldo e transferência atrás de uma camada de API, com implementação mock para desenvolver sem backend.",
        },
      ],
      en: [
        {
          title: "Navigation split by context",
          body: "Separate navigators for the authenticated, main and root flows, with route guards, keeping login screens isolated from the signed-in app.",
        },
        {
          title: "Global state and server state kept apart",
          body: "Redux Toolkit with Redux Persist for app state, and React Query for data that comes from the API.",
        },
        {
          title: "Schema-validated forms",
          body: "React Hook Form with Zod validates input before it reaches the services.",
        },
        {
          title: "Service layer with mock data",
          body: "Authentication, balance and transfer services sit behind an API layer, with a mock implementation to develop without a backend.",
        },
      ],
    },
    features: {
      pt: [
        "Login e cadastro de usuários",
        "Dashboard com visão geral da conta e saldo",
        "Envio e recebimento de transferências",
        "Histórico de transações",
        "Splash screen animada",
        "Layout adaptado a diferentes tamanhos de tela",
      ],
      en: [
        "User sign-in and registration",
        "Dashboard with account overview and balance",
        "Sending and receiving transfers",
        "Transaction history",
        "Animated splash screen",
        "Layout adapted to different screen sizes",
      ],
    },
    technologies: ["react-native", "typescript", "tailwind"],
    repoUrl: `${GITHUB}/BancoXYZ`,
    device: "phone",
    gallery: ["list", "chart", "form"],
  },
  {
    slug: "frontend-challenge",
    category: "web",
    placeholder: false,
    year: "2024",
    title: { pt: "Frontend Challenge", en: "Frontend Challenge" },
    summary: {
      pt: "Desafio técnico front-end em Next.js com carrinho, estado com Redux Toolkit, dados com TanStack Query e animações com Framer Motion.",
      en: "Front-end technical challenge in Next.js with a cart, Redux Toolkit state, TanStack Query data fetching and Framer Motion animations.",
    },
    role: {
      pt: "Projeto pessoal (desafio técnico)",
      en: "Personal project (technical challenge)",
    },
    overview: {
      pt: "Aplicação web em Next.js e TypeScript feita como desafio front-end, com identidade visual da Starsoft e um contador de carrinho no cabeçalho. O repositório inclui ambiente de qualidade (ESLint, Prettier, Husky) e Docker.",
      en: "Web application in Next.js and TypeScript built as a front-end challenge, with Starsoft branding and a cart counter in the header. The repository includes a quality setup (ESLint, Prettier, Husky) and Docker.",
    },
    decisions: {
      pt: [
        {
          title: "Estado do cliente e dados do servidor separados",
          body: "Redux Toolkit para o estado local (como o carrinho) e TanStack Query com Axios para buscar e cachear dados da API.",
        },
        {
          title: "Validação com Zod",
          body: "Esquemas Zod para validar dados na borda da aplicação.",
        },
        {
          title: "Qualidade e entrega automatizadas",
          body: "ESLint, Prettier e Husky para manter o padrão do código, e Dockerfile com docker-compose para rodar o projeto de forma reproduzível.",
        },
      ],
      en: [
        {
          title: "Client state and server data kept apart",
          body: "Redux Toolkit for local state (such as the cart) and TanStack Query with Axios to fetch and cache API data.",
        },
        {
          title: "Validation with Zod",
          body: "Zod schemas validate data at the edge of the application.",
        },
        {
          title: "Automated quality and delivery",
          body: "ESLint, Prettier and Husky keep the code consistent, and a Dockerfile with docker-compose runs the project reproducibly.",
        },
      ],
    },
    features: {
      pt: [
        "Next.js com TypeScript e estilos em Sass",
        "Contador de carrinho no cabeçalho",
        "Animações de interface com Framer Motion",
        "Ambiente com Docker e hooks de commit",
      ],
      en: [
        "Next.js with TypeScript and Sass styles",
        "Cart counter in the header",
        "Interface animations with Framer Motion",
        "Docker setup and commit hooks",
      ],
    },
    technologies: ["nextjs", "react", "typescript"],
    repoUrl: `${GITHUB}/frontend-challenge`,
    device: "browser",
    gallery: ["list", "dashboard", "form"],
  },
  {
    slug: "waiteapp-web",
    category: "web",
    placeholder: false,
    year: "2024",
    title: { pt: "WaiteApp Web", en: "WaiteApp Web" },
    summary: {
      pt: "Aplicação web em Next.js com tabelas, formulários, Storybook e testes, estilizada com Tailwind CSS.",
      en: "Next.js web application with tables, forms, Storybook and tests, styled with Tailwind CSS.",
    },
    role: {
      pt: "Projeto pessoal",
      en: "Personal project",
    },
    overview: {
      pt: "Front-end web em Next.js e TypeScript, estilizado com Tailwind CSS. O projeto reúne tabelas com TanStack Table, formulários com React Hook Form, notificações, animações com Motion e documentação de componentes em Storybook.",
      en: "Web front end in Next.js and TypeScript, styled with Tailwind CSS. The project brings together tables with TanStack Table, forms with React Hook Form, notifications, animations with Motion and component documentation in Storybook.",
    },
    features: {
      pt: [
        "Tabelas de dados com TanStack Table",
        "Formulários com React Hook Form",
        "Notificações com React Toastify",
        "Componentes documentados em Storybook",
        "Testes com Jest e análise de bundle",
      ],
      en: [
        "Data tables with TanStack Table",
        "Forms with React Hook Form",
        "Notifications with React Toastify",
        "Components documented in Storybook",
        "Tests with Jest and bundle analysis",
      ],
    },
    technologies: ["nextjs", "react", "typescript", "tailwind"],
    repoUrl: `${GITHUB}/WaiteApp-Web`,
    device: "browser",
    gallery: ["list", "dashboard", "form"],
  },
  {
    slug: "taskflow",
    category: "mobile",
    placeholder: false,
    year: "2025",
    title: { pt: "TaskFlow", en: "TaskFlow" },
    summary: {
      pt: "Gerenciador de tarefas em React Native e Expo, com barra de progresso, tema claro/escuro e dados salvos no aparelho.",
      en: "Task manager built with React Native and Expo, with a progress bar, light/dark theme and data stored on the device.",
    },
    role: {
      pt: "Projeto pessoal",
      en: "Personal project",
    },
    overview: {
      pt: "O TaskFlow é um aplicativo de lista de tarefas para organizar a rotina, desenvolvido com React Native e Expo. Oferece uma experiência fluida em Android e iOS, com listas otimizadas e persistência local.",
      en: "TaskFlow is a to-do app for organizing daily activities, built with React Native and Expo. It offers a smooth experience on Android and iOS, with optimized lists and local persistence.",
    },
    decisions: {
      pt: [
        {
          title: "Rotas baseadas em arquivos",
          body: "Expo Router organiza as telas por arquivos, com layout raiz e abas.",
        },
        {
          title: "Estado leve com Zustand",
          body: "Zustand para o estado das tarefas, com formulários validados por React Hook Form e Zod.",
        },
        {
          title: "Listas com FlashList",
          body: "FlashList para renderizar listas de forma eficiente.",
        },
      ],
      en: [
        {
          title: "File-based routing",
          body: "Expo Router organizes screens by file, with a root layout and tabs.",
        },
        {
          title: "Lightweight state with Zustand",
          body: "Zustand holds task state, with forms validated by React Hook Form and Zod.",
        },
        {
          title: "Lists with FlashList",
          body: "FlashList renders lists efficiently.",
        },
      ],
    },
    features: {
      pt: [
        "Adicionar, editar, concluir e excluir tarefas",
        "Barra de progresso de conclusão",
        "Tema claro, escuro ou automático, seguindo o sistema",
        "Persistência local com AsyncStorage",
        "Tela de configurações com limpeza de dados",
      ],
      en: [
        "Add, edit, complete and delete tasks",
        "Completion progress bar",
        "Light, dark or automatic theme following the system",
        "Local persistence with AsyncStorage",
        "Settings screen with data clearing",
      ],
    },
    technologies: ["react-native", "typescript", "tailwind"],
    repoUrl: `${GITHUB}/TaskFlow`,
    device: "phone",
    gallery: ["list", "form", "chart"],
  },
  {
    slug: "zaplist",
    category: "mobile",
    placeholder: false,
    year: "2025",
    title: { pt: "ZapList", en: "ZapList" },
    summary: {
      pt: "App de tarefas em React Native e Expo com recursos nativos: foto da câmera e localização por GPS em cada tarefa.",
      en: "Task app built with React Native and Expo using native features: camera photos and GPS location on every task.",
    },
    role: {
      pt: "Projeto pessoal",
      en: "Personal project",
    },
    overview: {
      pt: "O ZapList é um aplicativo de gerenciamento de tarefas que usa recursos nativos do aparelho, como câmera e localização. Foi desenvolvido com Expo, TypeScript e NativeWind, com foco em uma experiência fluida e responsiva.",
      en: "ZapList is a task management app that uses native device features such as the camera and location. It is built with Expo, TypeScript and NativeWind, aiming for a fluid and responsive experience.",
    },
    features: {
      pt: [
        "Criação de tarefas com foto e localização GPS",
        "Edição e visualização detalhada com foto e coordenadas",
        "Filtros de tarefas",
        "Tema claro e escuro",
        "Configurações e limpeza de dados",
      ],
      en: [
        "Task creation with photo and GPS location",
        "Editing and detailed view with photo and coordinates",
        "Task filters",
        "Light and dark theme",
        "Settings and data clearing",
      ],
    },
    technologies: ["react-native", "typescript", "tailwind"],
    screenshots: [
      {
        src: "https://i.imgur.com/0CxKM8E_d.webp?maxwidth=760&fidelity=grand",
        width: 760,
        height: 1647,
        alt: {
          pt: "ZapList: lista de tarefas",
          en: "ZapList: task list",
        },
        caption: {
          pt: "Lista de tarefas com filtros",
          en: "Task list with filters",
        },
      },
      {
        src: "https://i.imgur.com/EzUuGIN_d.webp?maxwidth=760&fidelity=grand",
        width: 760,
        height: 1647,
        alt: {
          pt: "ZapList: criação de nova tarefa",
          en: "ZapList: new task screen",
        },
        caption: {
          pt: "Nova tarefa, com foto e localização",
          en: "New task, with photo and location",
        },
      },
      {
        src: "https://i.imgur.com/hU9pQjH_d.webp?maxwidth=760&fidelity=grand",
        width: 760,
        height: 1647,
        alt: {
          pt: "ZapList: edição de tarefa",
          en: "ZapList: edit task screen",
        },
        caption: {
          pt: "Edição de tarefa",
          en: "Task editing",
        },
      },
      {
        src: "https://i.imgur.com/CHkiKMy_d.webp?maxwidth=760&fidelity=grand",
        width: 760,
        height: 1647,
        alt: {
          pt: "ZapList: detalhes da tarefa com foto e coordenadas",
          en: "ZapList: task details with photo and coordinates",
        },
        caption: {
          pt: "Detalhes com foto e coordenadas GPS",
          en: "Details with photo and GPS coordinates",
        },
      },
      {
        src: "https://i.imgur.com/TO34ctC_d.webp?maxwidth=760&fidelity=grand",
        width: 760,
        height: 1647,
        alt: {
          pt: "ZapList: tela de configurações",
          en: "ZapList: settings screen",
        },
        caption: {
          pt: "Configurações: tema e dados",
          en: "Settings: theme and data",
        },
      },
    ],
    repoUrl: `${GITHUB}/ZapList`,
    device: "phone",
    gallery: ["list", "form", "dashboard"],
  },
  {
    slug: "healthy-food",
    category: "landing",
    placeholder: false,
    year: "2021",
    title: { pt: "Healthy Food", en: "Healthy Food" },
    summary: {
      pt: "Site de receitas saudáveis em React, com página inicial de receitas em destaque, serviços, blog e cadastro.",
      en: "Healthy recipes website in React, with a home page featuring recipes, services, a blog and sign-up.",
    },
    role: {
      pt: "Projeto pessoal",
      en: "Personal project",
    },
    overview: {
      pt: "Site em React sobre alimentação saudável, com navegação para receitas, blog, entrar e cadastrar, e uma página inicial com receitas em destaque. O conteúdo de texto na versão publicada é provisório.",
      en: "React website about healthy eating, with navigation to recipes, blog, join and register, and a home page featuring recipes. Text content in the published version is placeholder copy.",
    },
    features: {
      pt: [
        "Página inicial com receitas em destaque",
        "Navegação entre páginas com React Router",
        "Carrossel com Swiper e animações de entrada com react-reveal",
        "Yup para validação de formulários",
      ],
      en: [
        "Home page with featured recipes",
        "Page navigation with React Router",
        "Carousel with Swiper and entrance animations with react-reveal",
        "Yup for form validation",
      ],
    },
    technologies: ["react", "javascript"],
    demoUrl: "https://healthy-food-pied.vercel.app",
    repoUrl: `${GITHUB}/healthy-food`,
    device: "browser",
    gallery: ["landing", "list", "form"],
  },
];

export const projectCategories: ProjectCategory[] = [
  "web",
  "mobile",
  "landing",
  "experiment",
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project;
  next: Project;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return { prev, next };
}
