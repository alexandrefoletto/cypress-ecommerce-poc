# Cypress e‑commerce POC v1

Este repositório é uma POC inicial, desenvolvida com **Page Object Model (POM)** e pipeline de **GitHub Actions** configurado.

## Conteúdo
- Fluxo crítico de compra (Add to cart -> Checkout)
- Estrutura de **Page Objects** em `cypress/pages/`
- Selectors centralizados
- Workflow de CI para rodar testes automaticamente em cada push/PR

## Pré-requisitos
- Node.js 16+ (recomendo 18 LTS)
- npm ou yarn

## Instalar e executar
```bash
npm install
npx cypress open
npx cypress run --e2e
```