# Vitrine Barueri

Vitrine digital de produções artesanais e criativas de Barueri — um projeto de
extensão universitária que dá visibilidade a artesãos, artesãs, confeiteiros e
confeiteiras independentes da cidade.

Cada participante tem um perfil próprio com apresentação, fotos do trabalho,
faixa de preço, prazo de produção e contato direto. **A vitrine não vende, não
processa pedidos e não guarda pagamentos**: ela aproxima quem faz de quem quer
encomendar. O projeto está alinhado ao ODS 8 (meta 8.3 — empreendedorismo,
criatividade e inovação para pequenos negócios) e à valorização do patrimônio
cultural imaterial.

A primeira participante publicada é **Maria Silva**, bordadeira de Barueri.

---

## Como rodar

Requisitos: Node.js 22 ou superior e npm.

```bash
npm install
npm start          # http://localhost:4200
```

| Comando                     | O que faz                                        |
| --------------------------- | ------------------------------------------------ |
| `npm start`                 | servidor de desenvolvimento com recarga imediata |
| `npm run build`             | build de produção em `dist/vitrine/browser`      |
| `npm test`                  | testes unitários (Vitest) em modo observação     |
| `npm test -- --watch=false` | roda a suíte uma vez                             |
| `npm run watch`             | build contínuo em modo desenvolvimento           |

Antes de commitar, o projeto usa Prettier (4 espaços, 100 colunas):

```bash
npx prettier --write "src/**/*.{ts,html,css}"
```

## Rotas

| Rota                      | Tela                                              |
| ------------------------- | ------------------------------------------------- |
| `/`                       | apresentação do projeto, categorias e parceiros   |
| `/parceiros/artesaos`     | lista de artesãos e artesãs, com prévia das obras |
| `/parceiros/confeiteiros` | lista de confeiteiros e confeiteiras              |
| `/<slug>`                 | perfil do parceiro (ex.: `/maria-silva`)          |
| qualquer outra            | página 404 amigável                               |

O slug do parceiro é o mesmo nome da pasta de dados e aparece na URL raiz, como
pedido no escopo do projeto.

## Estrutura

```
src/app/
├── components/         foto, ícone, marca e cartões
│   └── layout/         cabeçalho (menu responsivo) e rodapé
├── pages/              home, grupo, perfil do parceiro, 404
├── models/             contratos de Grupo e de Parceiro
├── services/
│   ├── parceiros.service.ts
│   └── seo.service.ts  título e metadados por rota
├── shared/utils/       link de WhatsApp, plural e slug
├── data/
│   ├── grupos.ts       definição das duas categorias
│   └── parceiros/
│       ├── registro.ts REGISTRO — a única lista que você edita
│       ├── maria-silva/ uma pasta por participante
│       └── _modelo/    MODELO para copiar + LEIA-ME.md
├── app.routes.ts
└── app.ts

public/
├── fontes/             Fraunces e Inter (woff2, uso offline)
└── imagens/
    ├── marcadores/     placeholders explícitos de capa, obra e retrato
    └── parceiros/      uma pasta de fotos por participante
```

## Adicionar um parceiro

O caminho completo está em
[`src/app/data/parceiros/_modelo/LEIA-ME.md`](src/app/data/parceiros/_modelo/LEIA-ME.md).
Em resumo:

1. Copie `src/app/data/parceiros/_modelo/` para
   `src/app/data/parceiros/<slug>/` e renomeie o arquivo para `<slug>.ts`.
2. Preencha o objeto seguindo os `TODO`, sem inventar informações.
3. Copie as fotos para `public/imagens/parceiros/<slug>/` e ajuste os caminhos
   no arquivo de dados.
4. Importe o objeto em `src/app/data/parceiros/registro.ts` e adicione-o ao
   array `PARCEIROS`.
5. Rode `npm start` e confira lista, perfil e link do WhatsApp.

Nenhuma página precisa ser alterada: a listagem do grupo e o perfil em
`/<slug>` são gerados a partir do registro. Campos opcionais (`desde`, preço,
prazo, encomenda, Instagram, e-mail) somem da tela quando não existem.

### Imagens e placeholders

Enquanto uma foto não chega, o site continua apresentável: os marcadores em
`public/imagens/marcadores/` têm nome explícito do arquivo e das dimensões, e o
componente `app-foto` troca automaticamente qualquer imagem quebrada por um
marcador. Para substituir, basta gravar o arquivo com o caminho indicado.

| Imagem    | Proporção | Tamanho sugerido | Onde aparece                |
| --------- | --------- | ---------------- | --------------------------- |
| `retrato` | 4:5       | 800 × 1000 px    | topo do perfil              |
| `obra-*`  | 4:5       | até 1200 px      | galeria do perfil e cartões |
| capa      | 3:2       | 1200 × 800 px    | cartão da categoria na home |

Formatos aceitos pelo navegador: `.jpg`, `.png` e `.webp`. Prefira JPG/WebP com
qualidade em torno de 80 para não pesar no celular. As imagens do perfil usam
`loading="lazy"`, `decoding="async"` e proporção fixa (sem "pulos" de layout).

## Decisões de projeto

**Angular 22 com componentes standalone, signals e detecção zoneless.** O
estado é simples e reativo sem `NgZone`; o serviço de parceiros guarda a lista
em um signal, então uma futura API pode substituir os dados estáticos sem
mexer nas páginas.

**Somente `@angular/cdk`. A vitrine tem identidade
visual própria (papel, tinta, terracota, tipografia editorial) e não usa
widgets complexos. `BreakpointObserver` para o menu responsivo com muito menos peso.

**Tipografia e cores.** Fraunces (serifada de display) e Inter (texto), ambas
self-hosted em woff2 com subconjunto latino, para funcionar offline e não
depender de CDN. Os tokens ficam em `src/styles.css`:

- cores-base: `--paper`, `--surface`, `--ink`, `--ink-2`, `--linha`;
- acentos: `--terracota` (artesãos) e `--vinho` (confeiteiros);
- tema por grupo: qualquer elemento com `data-grupo="artesaos"` ou
  `data-grupo="confeiteiros"` recebe `--grupo`, `--grupo-tinta`,
  `--grupo-suave` e `--grupo-borda` e pinta botões, chips e realces;
- medidas: `--largura`, `--gutter`, `--raio`, `--txt-*`.

**Acessibilidade básica.** Link "pular para o conteúdo"; foco movido para
`<main>` a cada troca de rota; `:focus-visible` visível; marcos semânticos e
hierarquia de títulos; `aria-current` nas migalhas e no menu; menu móvel com
`aria-expanded`/`aria-controls`, fechamento por Escape e devolução de foco;
ícones decorativos com `aria-hidden`; alts significativos nas fotos de obra e
alternativas vazias nas prévias redundantes; contraste conferido nos pares de
tinta sobre papel; suporte a `prefers-reduced-motion`.

**SEO e compartilhamento.** `SeoService` atualiza `<title>`, descrição,
`og:title` e `og:description` a cada rota. Como o app é uma SPA, robôs de redes
sociais ainda veem sempre o `index.html`: se isso importar, o próximo passo é
pré-renderizar as rotas no build.

**Testes.** Vitest com jsdom cobre o serviço de parceiros (busca, agrupamento,
relacionados), os utilitários (WhatsApp, plural, slug) e a estrutura do app.
A tela em si é conferida manualmente em desktop, tablet e celular.

## Publicação

O build é estático (`dist/vitrine/browser`). Sirva o diretório em qualquer host
estático e configure **fallback de SPA** para `index.html` — sem isso, abrir
`/maria-silva` diretamente devolve 404 do servidor. Em serviços como Netlify,
Vercel ou GitHub Pages, use a regra de rewrite/redirect correspondente. Para
publicar em um subdiretório, ajuste `baseHref` em `angular.json` ou passe
`ng build --base-href /caminho/`.
