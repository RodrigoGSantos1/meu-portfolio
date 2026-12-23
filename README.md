# Portfólio — Desenvolvedor Frontend

Portfólio bilíngue (pt-BR / en) em Next.js 16, com hero 3D interativo, estudos de caso por projeto e formulário de contato com provedor de e-mail plugável.

## Rodando

```bash
npm install
npm run dev        # http://localhost:3000  (redireciona para /pt ou /en)
npm run lint
npm run format:check
npx tsc --noEmit
npm run build && npm start
```

## Onde editar o conteúdo

Todo o conteúdo é dado, não JSX. Itens marcados com `placeholder: true` aparecem na tela com a etiqueta **Placeholder** (hoje nenhum está marcado).

| Arquivo                     | O que muda                                                    |
| --------------------------- | ------------------------------------------------------------- |
| `src/data/profile.ts`       | nome, iniciais, cargo, e-mail, GitHub, LinkedIn, foto, status |
| `src/data/projects.ts`      | projetos e estudos de caso (pt/en), links, galeria            |
| `src/data/experience.ts`    | experiência profissional (seção some se a lista ficar vazia)  |
| `src/data/education.ts`     | formação (idem)                                               |
| `src/data/stack.ts`         | tecnologias                                                   |
| `src/messages/{pt,en}.json` | textos da interface                                           |

Remova `placeholder: true` de cada item ao colocar o conteúdo real.

## Formulário de contato

Copie `.env.example` para `.env.local` e escolha um provedor:

- `CONTACT_PROVIDER=resend` com `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`
- `CONTACT_PROVIDER=webhook` com `CONTACT_WEBHOOK_URL`

Sem provedor configurado, o formulário valida e informa com honestidade que o envio não está ativo, oferecendo o e-mail direto. Nenhum envio é simulado.

Defina também `NEXT_PUBLIC_SITE_URL` com o domínio real (canonical, hreflang, sitemap e Open Graph dependem dele). Na Vercel, sem essa variável, o domínio de produção do projeto é usado automaticamente.

O jeito mais simples de ativar o formulário sem domínio próprio é o [Formspree](https://formspree.io): crie um formulário e use a URL dele em `CONTACT_WEBHOOK_URL`.

## Publicado em

https://meu-portfolio-ruby-zeta.vercel.app/pt

O endereço usado em canonical, sitemap e Open Graph está em `PRODUCTION_URL` (`src/data/profile.ts`). Ao ligar um domínio próprio, defina `NEXT_PUBLIC_SITE_URL`.

## Publicando na Vercel

1. Envie o projeto para um repositório no GitHub.
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório (o preset Next.js é detectado).
3. Em _Settings → Environment Variables_, adicione `CONTACT_WEBHOOK_URL` (ou as variáveis do Resend) e, se tiver domínio próprio, `NEXT_PUBLIC_SITE_URL`.
4. Faça o deploy. Depois, cadastre o `sitemap.xml` no Google Search Console.

As capturas de tela dos projetos vêm do Imgur (`images.remotePatterns` em `next.config.ts`). Para não depender de um serviço externo, copie as imagens para `public/` e troque os `src` em `src/data/projects.ts`.

## Estrutura

```
src/
  app/[locale]/          layout, home, projects/[slug], not-found, opengraph-image
  components/
    layout/ sections/ ui/ animations/ 3d/ projects/
  data/  hooks/  i18n/  lib/  messages/  types/
  proxy.ts               i18n + 404 real para slugs inexistentes
```

Sistema visual em [`DESIGN.md`](./DESIGN.md).

## Notas técnicas

- `cacheComponents` e `partialPrefetching` ativos: leituras de `params` ficam dentro de `<Suspense>`.
- A esfera 3D usa React Three Fiber com ambiente procedural (sem download de HDR). Há fallback em CSS quando não há WebGL, em `saveData` ou se o contexto for perdido.
- O aviso `THREE.Clock: This module has been deprecated` vem de dentro do `@react-three/fiber` (9.8.2) e não afeta o funcionamento.
