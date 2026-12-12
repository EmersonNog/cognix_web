# cognix_web

Site do Cognix (mkt.cognix-hub.com): React 19 + TypeScript + Vite + Tailwind CSS 4.

## Rotas

| Rota | Tela |
|---|---|
| `/` | LP de pré-lançamento da OAB (`src/app/view/lp/LpPageView.tsx`). `/oab/` redireciona para `/`. |
| `/termos-de-uso`, `/politica-de-privacidade`, `/politica-de-cookies` | Páginas legais |
| `/assinatura` | Checkout (AbacatePay) |
| `/contato` | Contato |

## LP da OAB

- **Seções:** um componente por seção em `src/app/view/lp/sections/`, na ordem montada em `LpPageView.tsx`.
  As faixas de CTA entre as dobras ficam em `sections/foldCtas.tsx`.
- **Oferta e prova:** preço, dias, plano do checkout e data da 1ª fase em `src/app/model/lp/offer.ts`.
- **Visual:** tema do Tailwind em `src/styles/lp.css` (`bg-paper`, `text-ink`, `bg-lime`, `font-display`…).
  Classes-base reutilizáveis em `src/app/view/lp/ui/classes.ts`, botão em `ui/Button.tsx`, `cn()` em `ui/cn.ts`.
- **Comportamento global:** contagem regressiva (`controller/lp/useCountdown.ts`), entrada ao rolar
  (`sr(i)` de `controller/lp/useScrollReveal.ts`), barra de progresso/navegação lateral/parallax (`view/lp/ScrollLayer.tsx`).
- **Checkout:** todo botão de compra tem `data-checkout`; o clique dispara o evento `cognix:checkout`
  em `controller/lp/useLpGlobalClicks.ts`, onde entra a integração com a API.
- **Imagens:** `src/assets/lp/` (importadas nos componentes).

## Comandos

```bash
npm run dev          # servidor local
npm run build        # tsc + build de produção em dist/
npm run lint
npm run deploy:prod  # build + envio para o servidor (scripts/deploy-prod.ps1)
```
