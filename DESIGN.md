# DESIGN.md — Portfólio

Sistema visual do portfólio: uma adaptação escura da linguagem do Cursor (profundidade por linhas finas, botões de 8px, cards de 12px, rótulos em mono) combinada com a paleta do projeto (verde elétrico + violeta).

## Princípios

1. **Um sistema só.** Tokens em `src/app/globals.css` (`@theme`). Nenhuma cor ou raio solto nos componentes.
2. **Profundidade por borda, não por sombra.** Superfícies se separam por `border-line` e por mudança de tom (`canvas → surface → elevated`).
3. **Verde é ação e foco.** `lime` marca CTA, link ativo, anel de foco e o destaque da headline. Nunca é usado como fundo grande.
4. **Violeta é raro.** Só em `PlaceholderTag`, acentos de mockup e luz do ambiente 3D. (A skill `design-taste-frontend` desencoraja violeta; a paleta pedida o exige, então o uso foi contido.)
5. **Movimento serve ao conteúdo.** Revelação ao entrar na tela, stagger curto, parallax leve. Tudo respeita `prefers-reduced-motion`.

## Tokens

| Token      | Valor                    | Uso                           |
| ---------- | ------------------------ | ----------------------------- |
| `canvas`   | `#090B10`                | fundo da página               |
| `surface`  | `#121620`                | cards, campos, painéis        |
| `elevated` | `#1A202C`                | hover de card, itens elevados |
| `ink`      | `#F5F5F0`                | texto principal               |
| `muted`    | `#9299A8`                | texto secundário              |
| `lime`     | `#C6FF5E`                | acento principal              |
| `violet`   | `#8275FF`                | acento secundário (raro)      |
| `line`     | `rgba(255,255,255,0.10)` | bordas                        |

Contrastes sobre `canvas`: `ink` ≈ 18:1, `muted` ≈ 7:1, `lime` ≈ 15:1, `violet` ≈ 5:1 (apenas texto pequeno em mono, com borda tracejada).

## Tipografia

- **Títulos:** Space Grotesk, peso 500, `letter-spacing: -0.03em`, `text-wrap: balance`.
- **Texto:** Inter. Parágrafos com `text-wrap: pretty`.
- **Rótulos:** JetBrains Mono, caixa alta, `.label-mono`.

| Classe              | Escala                                 |
| ------------------- | -------------------------------------- |
| `.display-mega`     | `clamp(2.6rem, 8vw + 0.25rem, 7.5rem)` |
| `.display-xl/lg/md` | títulos de seção e subtítulos          |
| `.lead`             | parágrafo de abertura                  |

## Componentes

- **Button** (`ui/Button`): `primary` (verde), `secondary` (borda), `ghost`. Altura mínima 44px (`md`) / 48px (`lg`). Estados: hover, `active` com leve escala, `disabled`, foco visível.
- **Tag / PlaceholderTag**: mono, borda fina. Placeholder usa borda tracejada violeta para ser impossível de ignorar.
- **Card de projeto**: link esticado (um único alvo clicável), mockup decorativo, categoria, resumo, problema, tecnologias.
- **Campo de formulário**: rótulo visível, `aria-invalid` + `aria-describedby`, erro inline com ícone, resumo com `role="alert"`.
- **Menu mobile**: `<dialog>` nativo (foco preso, Esc fecha, `overscroll-contain`).

## Estados

Toda superfície interativa tem hover, foco (`:focus-visible`, anel verde de 2px), active e disabled. Formulário: ocioso, inválido, enviando, sucesso, falha e "não configurado".

## Layout

Container `.page-container` (máx. 1280px, margens laterais fluidas), seções com `.section-y`, âncoras com `scroll-mt-16`. Testado em 375, 390, 430, 768, 1024, 1280 e 1440 sem rolagem horizontal.

## Proibido

Sombras coloridas, gradientes de fundo decorativos, glassmorphism em cards, ícones sem rótulo, texto em verde sobre fundo claro, `transition: all`, medidas de skill inventadas.
