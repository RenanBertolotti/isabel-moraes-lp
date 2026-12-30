# Isabel Moraes · LP de joias

Landing page e catálogo em Vite, React, TypeScript, Tailwind e shadcn/ui.

## Rodar localmente

```sh
npm install
npm run dev
```

Para ver o build de produção:

```sh
npm run build && npm run preview
```

## Verificações

```sh
npm run lint
npm test
npm run build
```

## Configuração

- Número de WhatsApp: `WHATSAPP_NUMBER` em `src/config/site.ts`. Enquanto estiver vazio, os links abrem o seletor de contatos do WhatsApp.
- Produtos: `src/data/products.ts`. Preços em centavos; `priceCents: null` exibe "Valor sob consulta".

## GitHub Pages

O build usa o caminho base `/isabel-moraes-lp/`. Para trocar, defina `VITE_BASE` (veja `.env.example`).

As rotas usam hash (`/isabel-moraes-lp/#/catalogo`) para que o link direto e o recarregamento funcionem no GitHub Pages.

O workflow `.github/workflows/deploy-pages.yml` publica a cada push em `prod` ou por disparo manual. No repositório, configure Pages com a origem "GitHub Actions". Para reverter, reverta o commit em `prod` ou rode de novo um workflow anterior.
