import type { Job } from "@/types/content";

/**
 * Work history, newest first. Source: LinkedIn. Figures such as percentages are the ones
 * stated on the LinkedIn profile. An empty array hides the section and its navigation link.
 */
export const jobs: Job[] = [
  {
    id: "deal-group-vertem",
    placeholder: false,
    company: "Deal Group · Vertem",
    role: {
      pt: "Desenvolvedor Front-end",
      en: "Front-end Developer",
    },
    start: "2026-04",
    end: null,
    description: {
      pt: "Contratado pela Deal Group e alocado em regime fixo na Vertem, no time de Front-end, com foco em interfaces, qualidade e Design System. Híbrido, em São Paulo.",
      en: "Hired by Deal Group and embedded full time at Vertem on the Front-end team, focused on interfaces, quality and the Design System. Hybrid, in São Paulo.",
    },
    responsibilities: {
      pt: [
        "Manutenção e evolução de sistemas front-end em React, melhorando estabilidade e experiência do usuário",
        "Micro front-ends com Module Federation, permitindo entregas independentes por módulo",
        "Bibliotecas para consumo no React, reutilizando componentes e padronizando a UI entre módulos",
        "Organização dos repositórios e estruturação do Design System para padronizar componentes e acelerar o time",
        "Testes unitários e end-to-end em cenários críticos, aumentando a cobertura em cerca de 40% e reduzindo regressões",
      ],
      en: [
        "Maintained and evolved React front-end systems, improving stability and user experience",
        "Built micro front ends with Module Federation, enabling independent delivery per module",
        "Developed React libraries that reuse components and standardize the UI across modules",
        "Organized repositories and structured the Design System to standardize components and speed up the team",
        "Added unit and end-to-end tests to critical flows, raising coverage by about 40% and reducing regressions",
      ],
    },
    technologies: ["react", "javascript"],
  },
  {
    id: "dartha",
    placeholder: false,
    company: "Dartha",
    role: {
      pt: "Desenvolvedor Front-end (Full Stack leve)",
      en: "Front-end Developer (light Full Stack)",
    },
    start: "2024-07",
    end: "2026-02",
    description: {
      pt: "Plataforma educacional baseada em Inteligência Artificial, com foco em front-end e integrações. Trabalho remoto.",
      en: "AI-based educational platform, focused on front end and integrations. Remote.",
    },
    responsibilities: {
      pt: [
        "Interfaces em React/Next.js e TypeScript com SSR, SSG e ISR, melhorando SEO e tempo de resposta",
        "Integração de APIs REST e serviços de IA (LangChain, OpenAI, Anthropic) para busca e análise de documentos",
        "Design System com Tailwind CSS e Radix UI, acelerando entregas e padronizando a UI",
        "Colaboração na stack com FastAPI, Node.js, PostgreSQL e Prisma",
        "Deploys e testes automatizados com GitHub Actions, Docker e AWS (EC2/ECS)",
        "Cobertura de testes de ~40% para +75% (Jest/Testing Library) e ~30% menos bugs em produção",
      ],
      en: [
        "Built React/Next.js and TypeScript interfaces with SSR, SSG and ISR, improving SEO and response time",
        "Integrated REST APIs and AI services (LangChain, OpenAI, Anthropic) for document search and analysis",
        "Created a Design System with Tailwind CSS and Radix UI, speeding up delivery and standardizing the UI",
        "Collaborated on a stack with FastAPI, Node.js, PostgreSQL and Prisma",
        "Automated deploys and tests with GitHub Actions, Docker and AWS (EC2/ECS)",
        "Raised test coverage from ~40% to 75%+ (Jest/Testing Library) and cut production bugs by ~30%",
      ],
    },
    technologies: [
      "react",
      "nextjs",
      "typescript",
      "tailwind",
      "nodejs",
      "rest-api",
      "github",
    ],
  },
  {
    id: "one-internet-group",
    placeholder: false,
    company: "One Internet Group",
    role: {
      pt: "Desenvolvedor Front-end",
      en: "Front-end Developer",
    },
    start: "2023-09",
    end: "2024-06",
    description: {
      pt: "Aplicações web com foco em responsividade e experiência do usuário, em time Agile/Scrum com designers, POs e back-end. Presencial, em São Paulo.",
      en: "Web applications focused on responsiveness and user experience, in an Agile/Scrum team with designers, POs and back end. On site, in São Paulo.",
    },
    responsibilities: {
      pt: [
        "Aplicações em React, Next.js e TypeScript com responsive design e UX",
        "UI com HTML/CSS, SASS/LESS, Tailwind e Styled-components, garantindo consistência entre dispositivos",
        "Consumo de APIs RESTful e estado complexo com Redux",
        "Design System com Storybook, Radix UI e Figma, reduzindo retrabalho entre design e engenharia",
        "Testes (Jest/Testing Library) e qualidade (ESLint, Prettier, Husky), cortando ~25% das regressões pós-deploy",
      ],
      en: [
        "Built applications in React, Next.js and TypeScript with responsive design and UX",
        "Implemented UI with HTML/CSS, SASS/LESS, Tailwind and Styled-components for multi-device consistency",
        "Consumed RESTful APIs and handled complex state with Redux",
        "Structured a Design System with Storybook, Radix UI and Figma, reducing rework between design and engineering",
        "Introduced tests (Jest/Testing Library) and quality tooling (ESLint, Prettier, Husky), cutting ~25% of post-deploy regressions",
      ],
    },
    technologies: [
      "react",
      "nextjs",
      "typescript",
      "tailwind",
      "styled-components",
      "figma",
      "rest-api",
    ],
  },
  {
    id: "grupo-gcb",
    placeholder: false,
    company: "Grupo GCB",
    role: {
      pt: "Desenvolvedor Front-end",
      en: "Front-end Developer",
    },
    start: "2021-07",
    end: "2023-09",
    description: {
      pt: "Produtos web integrados a sistemas financeiros, em entregas contínuas com times Agile/Scrum.",
      en: "Web products integrated with financial systems, in continuous delivery with Agile/Scrum teams.",
    },
    responsibilities: {
      pt: [
        "Produtos web em React/Next.js integrados a sistemas financeiros via APIs REST",
        "Otimização de performance (Webpack, cache e boas práticas de front), reduzindo ~20% o tempo de carregamento das telas principais",
        "Apoio a pipelines de CI/CD com Node.js, Docker e AWS, diminuindo o deploy de ~2h para ~15 min",
        "Testes unitários e de integração com Jest, Vitest e Testing Library, reduzindo falhas em produção",
      ],
      en: [
        "Delivered web products in React/Next.js integrated with financial systems through REST APIs",
        "Optimized performance (Webpack, caching and front-end best practices), cutting ~20% of load time on the main screens",
        "Supported CI/CD pipelines with Node.js, Docker and AWS, reducing deploys from ~2h to ~15 min",
        "Wrote unit and integration tests with Jest, Vitest and Testing Library, reducing production failures",
      ],
    },
    technologies: ["react", "nextjs", "nodejs", "rest-api"],
  },
  {
    id: "nambbu",
    placeholder: false,
    company: "namBBU",
    role: {
      pt: "Desenvolvedor Front-end (Estágio)",
      en: "Front-end Developer (Internship)",
    },
    start: "2020-04",
    end: "2021-07",
    description: {
      pt: "Landing pages, sites de marketing, dashboards e apps mobile, em parceria com design e marketing.",
      en: "Landing pages, marketing sites, dashboards and mobile apps, working with design and marketing.",
    },
    responsibilities: {
      pt: [
        "Landing pages, sites de marketing e dashboards em React e JavaScript, com foco em conversão",
        "Apps mobile com React Native e Expo, priorizando UI/UX e engajamento",
        "Integração de WordPress e APIs REST para atualizar campanhas rapidamente",
        "SEO e performance: ~35% mais tráfego orgânico e ~20% menos taxa de rejeição",
        "Alinhamento das entregas às metas de negócio junto a design (Figma) e marketing",
      ],
      en: [
        "Built landing pages, marketing sites and dashboards in React and JavaScript, focused on conversion",
        "Developed mobile apps with React Native and Expo, prioritizing UI/UX and engagement",
        "Integrated WordPress and REST APIs for fast campaign updates",
        "Improved SEO and performance: ~35% more organic traffic and ~20% lower bounce rate",
        "Aligned deliveries with business goals together with design (Figma) and marketing",
      ],
    },
    technologies: ["react", "javascript", "react-native", "figma", "rest-api"],
  },
];
