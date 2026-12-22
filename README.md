# Igreja Amor e Fé, site oficial

Landing page institucional moderna e premium (React 19 + Astryx), em português.
Um lugar para ser amado: cultos domingo às 18h, quarta às 19h30, MOVE Jovens sábado às 19h30, em Mogi Mirim/SP.

## Rodar localmente

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build de produção

```bash
npm run build      # gera dist/ (site estático, pronto para publicar)
```

## Estrutura

```
index.html                  título, fontes (Google Fonts), meta tags
public/favicon.svg          logo oficial (círculo + A + cruz)
src/
  main.tsx                  entrada: tema Astryx + App
  App.tsx                   página (header, hero, seções, rodapé)
  index.css                 sistema visual (tokens Hallmark + composição)
  config.ts                 ★ dados da igreja: endereço, WhatsApp, Instagram, YouTube
  components/Logo.tsx       logo oficial em SVG
  lib/sermons.ts            últimas pregações automáticas do YouTube (feed RSS)
  themes/amor-e-fe.ts       tema Astryx da marca (cores e fontes)
.hallmark/                  processo Hallmark (PROGRESS.md, log, screenshots)
```

## Dados da igreja

Tudo fica em `src/config.ts` (um lugar só):

- **Endereço:** Rua Gastão de Freitas, R. Prof. Gastão F. Almada, 68, Centro, Mogi Mirim/SP
- **Instagram:** [@souigrejaamorefe](https://www.instagram.com/souigrejaamorefe)
- **YouTube:** [@IgrejaAmoreFéOficial](https://www.youtube.com/@IgrejaAmoreF%C3%A9Oficial)
- **WhatsApp:** (19) 99838-7995
- **Facebook:** [Igreja Amor e Fé](https://www.facebook.com/p/Igreja-Amor-e-F%C3%A9-61557759844540/)

## Mensagens automáticas

Os cards de "Últimas mensagens" buscam o feed RSS público do canal a cada
carregamento (e a cada 15 min com a página aberta), filtram só pregações
(ignora fundo musical, audiobook, shorts) e priorizam lives. Sem chave de API.
Se o feed falhar, mantém os vídeos gravados no código como reserva.

## Design

- Paleta **Creme & Terracota**: fundo off-white `#FAF3E7`, superfícies bege
  claro `#F2E8D8`, areia/bordas `#D0C3B1`, tinta carvão quente `#2B211A`,
  acento terracota `#CB6843` (botões primários em tom profundo `#A44A2A`
  para contraste) e blocos escuros (manifesto e rodapé) `#241A14`
- Hero cinematográfico (referência Orvante Agency, via MotionSites): foto
  colorida em tela cheia com zoom lento, título enorme que sobe por linhas,
  contagem regressiva para o próximo culto e letreiro terracota em movimento;
  a missão se acende palavra por palavra ao rolar (manifesto preto)
- Fontes equivalentes gratuitas: **Inter Tight** (títulos) e **Instrument Sans** (corpo)
- Tema Astryx customizado em `src/themes/amor-e-fe.ts`
  (recompilar com `npx astryx theme build src/themes/amor-e-fe.ts` após editar)
- Processo Hallmark documentado em `.hallmark/PROGRESS.md`

## Publicar

Faça deploy da pasta `dist/` em qualquer hospedagem estática
(Netlify, Vercel, GitHub Pages etc.).
