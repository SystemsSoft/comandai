# Komandaí — Front

Versão para Portugal do Cardápio Online: menu na mesa por QR Code, app do empregado de mesa, cozinha em
tempo real, entregas, caixa, stock e gestão do restaurante. Em euro e pt-PT, **sem parte fiscal** (a
faturação fica no programa certificado pela AT que o restaurante já usa).

React 18 + Vite + TypeScript + Tailwind CSS, com Socket.IO para o tempo real.

Usa o **mesmo código de backend** do Cardápio Online (FastAPI, em Python), numa instância própria (`/eu`, serviço `cardapio-eu`, banco `/opt/cardapio/data-eu/komandai.db`). Os restaurantes registados por este front
ficam com `pais = 'PT'` no servidor, o que define formas de pagamento (MB WAY, Multibanco…), telemóvel de
9 dígitos e o preço da subscrição no Stripe em EUR (`STRIPE_PRICE_ID_EUR`).

## Correr no computador

Precisa do Node.js 20 ou mais recente.

```bash
npm install
npm run dev          # http://localhost:5173
```

Por omissão o front fala com a instância Europa em produção, **https://cardapioonline.online/eu** (API,
tempo real e fotos), que tem banco de dados próprio, separado dos restaurantes do Brasil. Para testar com um backend local, crie `.env.local` com `VITE_API_URL=http://localhost:3333`.
Cuidado: com o servidor de produção, os registos e pedidos feitos em testes são reais.

```bash
npm run typecheck    # verifica os tipos
npm run build        # gera dist/ (pode ser alojado em qualquer endereço: a API é chamada por CORS)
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
