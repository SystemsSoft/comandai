# Comandaí — Front

Versão para Portugal do Cardápio Online: menu na mesa por QR Code, app do empregado de mesa, cozinha em
tempo real, entregas, caixa, stock e gestão do restaurante. Em euro e pt-PT, **sem parte fiscal** (a
faturação fica no programa certificado pela AT que o restaurante já usa).

React 18 + Vite + TypeScript + Tailwind CSS, com Socket.IO para o tempo real.

Usa o **mesmo backend** do Cardápio Online (FastAPI, em Python). Os restaurantes registados por este front
ficam com `pais = 'PT'` no servidor, o que define formas de pagamento (MB WAY, Multibanco…), telemóvel de
9 dígitos e o preço da subscrição no Stripe em EUR (`STRIPE_PRICE_ID_EUR`).

## Correr no computador

Precisa do Node.js 20 ou mais recente e do backend a correr em `http://localhost:3333`.

```bash
npm install
npm run dev          # http://localhost:5173 (o Vite passa /api, /uploads e /socket.io ao backend)
```

Para apontar para outro backend: `API_URL=http://outro-endereco:3333 npm run dev`.

```bash
npm run typecheck    # verifica os tipos
npm run build        # gera dist/
```

## Publicação

Ainda não há deploy automático: a publicação é manual e pede confirmação.

## Estrutura

| Pasta | Conteúdo |
|---|---|
| `src/pages/cliente` | Menu, carrinho, pedidos e conta (`/cliente/:rid/mesa/:numero?t=...`) |
| `src/pages/gestao` | Área do restaurante (`/gestao/...`) |
| `src/pages/garcom` | App do empregado com notificações push (`/garcom/:rid?t=...`) |
| `src/pages/entrega` | Pedido de entrega pelo link/QR do restaurante (`/entrega/:rid`) |
| `src/lib` | API, tempo real, formatação, som e cor da marca |
| `src/components` | Componentes de interface |
| `public/` | Ícones, service worker do empregado (`sw-garcom.js`) e imagens da landing |

As URLs `/cliente/...` e `/garcom/...` são as dos QR Codes impressos — não mude sem gerar QR Codes novos.
