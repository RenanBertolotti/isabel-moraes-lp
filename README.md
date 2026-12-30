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
