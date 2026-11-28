/**
 * Models das categorias de participantes da vitrine.
 *
 * Cada grupo reúne um conjunto de parceiros e define os textos, a rota e a
 * imagem de capa usados na navegação e na página inicial.
 */

/**
 * `GrupoId`
 *
 * Identificador de um grupo de participantes, usado na navegação e na URL.
 */
export type GrupoId = 'artesaos' | 'confeiteiros';

/**
 * `Grupo`
 *
 * Metadados de um grupo, textos, cores e imagem de capa.
 */
export interface Grupo {
    /** Identificador do grupo: "artesaos" ou "confeiteiros". */
    id: GrupoId;
    /** Nome completo, usado em títulos: "Artesãos e artesãs". */
    nome: string;
    /** Nome curto, usado na navegação: "Artesãos". */
    nomeCurto: string;
    /** Nome da categoria: "Artesanato e trabalhos manuais". */
    titulo: string;
    /** Parágrafo de apresentação do grupo. */
    descricao: string;
    /** Exemplos de técnicas e produtos do grupo. */
    exemplos: readonly string[];
    /** Caminho absoluto da listagem: "/parceiros/artesaos". */
    rota: string;
    /** Imagem de capa de reserva, usada quando o grupo ainda não tem fotos. */
    capa: string;
}
