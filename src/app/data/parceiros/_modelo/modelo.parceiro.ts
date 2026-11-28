import type { Parceiro } from '../../../models/parceiro.model';

/**
 *
 *  MODELO DE PARCEIRO: copie este arquivo, preencha e registre.
 *
 * Como usar
 *
 * 1. Copie o diretório `src/app/data/parceiros/_modelo/` para
 *    `src/app/data/parceiros/<slug>/`, trocando `<slug>` pelo identificador
 *    do parceiro (minúsculas, sem acento, com hífens: "ana-souza").
 * 2. Renomeie este arquivo para `<slug>.ts` e renomeie o objeto abaixo.
 * 3. Copie as fotos para `public/imagens/parceiros/<slug>/`.
 * 4. Registre o objeto em `src/app/data/parceiros/registro.ts`.
 *
 * As imagens abaixo apontam para marcadores provisórios. Enquanto não houver
 * fotos, deixe os caminhos como estão. A página continua apresentável.
 */
export const novoParceiro: Parceiro = {
    // TODO: identificador da URL. Só letras minúsculas, números e hífens.
    slug: 'nome-do-parceiro',

    // TODO: nome público (como a pessoa quer ser apresentada).
    nome: 'Nome do Parceiro',

    // TODO: escolha o grupo: 'artesaos' ou 'confeiteiros'.
    grupo: 'artesaos',

    // TODO: o ofício em poucas palavras. Ex.: "Crochê e decoração".
    oficio: 'Ofício em poucas palavras',

    // TODO: cidade e estado.
    cidade: 'Barueri - SP',

    // Opcional: ano em que começou no ofício. Aparece como "Desde 2018".
    // desde: 2018,

    // TODO: duas frases curtas. Aparecem no cartão da listagem e no topo do
    // perfil. Diga o que a pessoa faz e o que torna o trabalho dela único.
    resumo: 'Uma ou duas frases sobre o trabalho, o tempo de experiência e o que a pessoa produz.',

    // TODO: parágrafos da seção "Sobre o trabalho". Conte a história, as
    // técnicas, de quem aprendeu, o que o artesanato significa para a pessoa.
    // Cada item do array vira um parágrafo.
    apresentacao: [
        'Primeiro parágrafo: quem é a pessoa e o que ela produz.',
        'Segundo parágrafo: técnicas, materiais e jeito de trabalhar.',
        'Terceiro parágrafo (opcional): história, aprendizado, planos.',
    ],

    // Foto de perfil. Troque pelo caminho da foto real quando tiver.
    // Proporção recomendada: 4:5 (ex.: 800 × 1000 px).
    retrato: '/imagens/marcadores/modelo-retrato.svg',

    // TODO: peças exibidas na vitrine. Recomendado: 3 a 6 obras.
    // A primeira imagem de cada obra também aparece no cartão da listagem.
    obras: [
        {
            titulo: 'Nome da peça 01',
            descricao: 'O que é, como é feita, materiais e para que serve.',
            imagem: '/imagens/marcadores/modelo-obra.svg',
            // Opcional: "a partir de R$ 45" ou "sob consulta".
            // preco: 'a partir de R$ 45',
        },
        {
            titulo: 'Nome da peça 02',
            descricao: 'O que é, como é feita, materiais e para que serve.',
            imagem: '/imagens/marcadores/modelo-obra-2.svg',
        },
        {
            titulo: 'Nome da peça 03',
            descricao: 'O que é, como é feita, materiais e para que serve.',
            imagem: '/imagens/marcadores/modelo-obra-3.svg',
        },
    ],

    // TODO (opcional): faixa de preço. Ex.: "R$ 20 a R$ 80".
    faixaDePreco: 'R$ 00 a R$ 00',

    // TODO (opcional): prazo de produção. Ex.: "3 a 4 dias por peça".
    tempoDeProducao: 'X dias por peça',

    // TODO (opcional): como funcionam as encomendas (personalização, sinal,
    // entrega, retirada...). Não prometa nada que o parceiro não combinou.
    encomenda: 'Explique aqui como a pessoa faz para encomendar uma peça.',

    // TODO: materiais usados. Cada item vira uma etiqueta.
    materiais: ['Material 1', 'Material 2', 'Material 3'],

    // TODO: técnicas. Cada item vira uma etiqueta.
    tecnicas: ['Técnica 1', 'Técnica 2'],

    contato: {
        // TODO: telefone com DDD, como deve aparecer na página. O link do
        // WhatsApp é montado automaticamente pelo site.
        whatsapp: '11 90000-0000',

        // Opcional: mensagem que já vem escrita ao abrir o WhatsApp.
        whatsappMensagem: 'Olá! Vi seu trabalho na Vitrine Barueri e gostaria de saber mais.',

        // Opcional: perfil do Instagram, sem @.
        // instagram: 'perfil.do.parceiro',

        // Opcional: e-mail de contato.
        // email: 'contato@exemplo.com',
    },
};
