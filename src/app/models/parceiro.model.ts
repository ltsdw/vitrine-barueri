import type { GrupoId } from './grupo.model';

/**
 * Models de dados de um participante da vitrine.
 *
 * Cada parceiro é um objeto que segue a interface `Parceiro`. Para adicionar
 * um novo participante, copie o diretório `data/parceiros/_modelo/`, preencha os
 * dados e registre o objeto em `data/parceiros/registro.ts` (instruções em
 * `src/app/data/parceiros/_modelo/LEIA-ME.md`).
 */

/**
 * `Obra`
 *
 * Uma peça do portfólio do parceiro.
 */
export interface Obra {
    /** Nome curto e descritivo: "Enxoval personalizado". */
    titulo: string;
    /** Uma ou duas frases sobre a peça, técnica e contexto. */
    descricao: string;
    /** Caminho da foto em /public/imagens/parceiros/<slug>/. */
    imagem: string;
    /** Preço ou observação, opcional: "a partir de R$ 35". */
    preco?: string;
}

/**
 * `Contato`
 *
 * Formas de contato divulgadas pelo parceiro.
 */
export interface Contato {
    /** Telefone com DDD, como exibido: "11 91234-5678". */
    whatsapp?: string;
    /** Mensagem pré-preenchida ao abrir o WhatsApp. Opcional. */
    whatsappMensagem?: string;
    /** Perfil do Instagram, sem @: "maria.bordados". Opcional. */
    instagram?: string;
    /** E-mail de contato. Opcional. */
    email?: string;
}

/**
 * `Parceiro`
 *
 * Um participante da vitrine, com apresentação, portfólio e contato.
 */
export interface Parceiro {
    /** Identificador usado na URL: "/maria-silva". */
    slug: string;
    /** Nome público, como a pessoa quer ser apresentada. */
    nome: string;
    /** Grupo ao qual o parceiro pertence. */
    grupo: GrupoId;
    /** Ofício em poucas palavras: "Bordado e personalização de enxovais". */
    oficio: string;
    /** Cidade e estado, como exibidos no perfil. */
    cidade: string;
    /** Ano em que começou a trabalhar com o ofício. Opcional. */
    desde?: number;
    /** Duas frases usadas nos cartões e no topo do perfil. */
    resumo: string;
    /** Parágrafos da seção "Sobre o trabalho". */
    apresentacao: readonly string[];
    /** Foto de perfil. Use o marcador enquanto não houver uma foto. */
    retrato: string;
    /** Peças exibidas na vitrine. A primeira imagem também aparece no cartão. */
    obras: readonly Obra[];
    /** Faixa de preços, como "R$ 20 a R$ 80". Opcional. */
    faixaDePreco?: string;
    /** Prazo de produção, como "3 a 4 dias por peça". Opcional. */
    tempoDeProducao?: string;
    /** Como funcionam as encomendas. Opcional. */
    encomenda?: string;
    /** Materiais usados no trabalho. Cada item vira uma etiqueta. */
    materiais: readonly string[];
    /** Técnicas dominadas. Cada item vira uma etiqueta. */
    tecnicas: readonly string[];
    /** Formas de contato divulgadas. */
    contato: Contato;
}
