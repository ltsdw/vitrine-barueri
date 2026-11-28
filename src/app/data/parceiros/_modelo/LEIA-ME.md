# Como adicionar um parceiro à vitrine

Cada participante é uma pasta independente. Para publicar alguém novo, copie o
modelo, preencha os dados e registre. Não é preciso mexer em nenhuma página.

## Passo a passo

1. **Copie a pasta de dados**

    ```bash
    cp -r src/app/data/parceiros/_modelo src/app/data/parceiros/ana-souza
    mv src/app/data/parceiros/ana-souza/modelo.parceiro.ts \
       src/app/data/parceiros/ana-souza/ana-souza.ts
    ```

    O nome da pasta e do arquivo deve ser o _slug_: minúsculas, sem acento, com
    hífens. O slug vira a URL do perfil (`/ana-souza`).

2. **Crie a pasta de fotos**

    ```bash
    mkdir -p public/imagens/parceiros/ana-souza
    ```

    Copie as fotos com nomes simples (`retrato.jpg`, `obra-1.jpg`,
    `obra-2.jpg`...). Enquanto não houver foto, use os marcadores de
    `public/imagens/marcadores/`. O modelo já aponta para eles.

3. **Preencha o arquivo de dados**

    Abra `ana-souza.ts`, renomeie `novoParceiro` para `anaSouza` e siga os
    comentários `TODO`. Os campos `slug`, `nome`, `grupo`, `oficio`, `resumo`,
    `apresentacao`, `retrato`, `obras`, `materiais`, `tecnicas` e `contato` são
    obrigatórios; os demais são opcionais e simplesmente não aparecem se
    ficarem de fora.

4. **Registre o parceiro**

    Em `src/app/data/parceiros/registro.ts`:

    ```ts
    import { anaSouza } from './ana-souza/ana-souza';

    export const PARCEIROS: readonly Parceiro[] = [mariaSilva, anaSouza];
    ```

5. **Confira**

    ```bash
    npm start
    ```

    O parceiro aparece em `/parceiros/<grupo>` e o perfil em `/<slug>`.

## Fotos e imagens

| Uso           | Proporção  | Tamanho sugerido | Onde fica                                   |
| ------------- | ---------- | ---------------- | ------------------------------------------- |
| Retrato       | 4:5        | 800 × 1000 px    | `public/imagens/parceiros/<slug>/`          |
| Obras         | 4:5 ou 1:1 | até 1200 px      | `public/imagens/parceiros/<slug>/`          |
| Capa do grupo | 3:2        | 1200 × 800 px    | `public/imagens/marcadores/` (edite a capa) |

- Formatos aceitos pelo navegador: JPG, PNG, WebP, AVIF e SVG.
- Prefira JPG/WebP com no máximo ~250 KB por foto.
- **Sempre** escreva um `alt` descritivo ao substituir uma imagem: o dado do
  parceiro não tem campo de alt, então use títulos e descrições das obras para
  descrever o que aparece. Se a foto não acrescentar informação, mantenha o
  marcador.
- Os marcadores atuais são SVGs com o nome do arquivo escrito dentro. Substitua
  o arquivo mantendo o mesmo nome ou atualize o caminho no `.ts`.

## Onde ficam as coisas

```
src/app/
├── data/
│   ├── grupos.ts                  # grupos, textos e capas
│   └── parceiros/
│       ├── registro.ts            # registro: é aqui que se adiciona o parceiro
│       ├── maria-silva/           # um parceiro publicado
│       └── _modelo/               # este modelo
├── models/
│   ├── grupo.model.ts             # contrato de Grupo (não precisa editar)
│   └── parceiro.model.ts          # contrato de Parceiro (não precisa editar)
├── services/parceiros.service.ts  # consultas usadas pelas páginas
└── shared/utils/utilidades.ts     # WhatsApp, plural e slug
```
