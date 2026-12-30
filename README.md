# Isabel Moraes · LP de joias

Landing page e catálogo de joias feitos com Vite, React, TypeScript, Tailwind e shadcn/ui.

## Execução local

Requer Node.js 24.

```sh
npm ci           # instala as dependências
npm run dev      # servidor de desenvolvimento
npm test         # testes unitários
npm run build    # gera o site em dist/
npm run preview  # serve o conteúdo de dist/
```

O site é servido em `/isabel-moraes-lp/`. O catálogo usa a rota `#/catalogo`.

## WhatsApp

Informe o número em `WHATSAPP_NUMBER`, no arquivo `src/config/site.ts`. Use apenas dígitos, com o código do país e o DDD (por exemplo, `5511999999999`). Enquanto o valor estiver vazio, os botões abrem o seletor de contatos do WhatsApp.

Os produtos ficam em `src/data/products.ts`, com preços em centavos. `priceCents: null` exibe "Valor sob consulta".

## Envio para o GitHub

1. Crie o repositório privado `isabel-moraes-lp` na conta `gabriel-moretti`, sem README, `.gitignore` ou licença.
2. Na pasta do projeto, execute:

```sh
git remote add origin https://github.com/gabriel-moretti/isabel-moraes-lp.git
git branch prod
git push -u origin prod
```

O comando `git branch prod` cria a branch `prod` a partir da branch atual.

## Publicação no GitHub Pages

1. No repositório, abra **Settings > Pages**.
2. Em **Source**, selecione **GitHub Actions**.
3. Se o primeiro envio ocorreu antes dessa configuração, execute o workflow **Deploy GitHub Pages** manualmente na aba **Actions**.

Observações:

- O GitHub Pages em repositório privado exige um plano pago do GitHub.
- Todo push em `prod` publica o site automaticamente. Recomenda-se exigir revisores no environment `github-pages` (**Settings > Environments**).
- Se o repositório for renomeado, atualize `VITE_BASE` (padrão `/isabel-moraes-lp/`) no `.env.example` e no valor padrão de `vite.config.ts`, ou defina a variável no workflow `.github/workflows/deploy-pages.yml`.
- Para reverter uma publicação, reverta o commit em `prod`.
