import type { Grupo, GrupoId } from '../models/grupo.model';

/**
 * `GRUPOS`
 *
 * Grupos exibidos na vitrine.
 *
 * A ideia é ser possível um dia expandir os grupos para pintores, músicos, etc.
 *
 * As cores de cada grupo ficam em `src/styles.css` (seletores `[data-grupo="..."]`).
 */
export const GRUPOS: Record<GrupoId, Grupo> = {
    artesaos: {
        id: 'artesaos',
        nome: 'Artesãos e artesãs',
        nomeCurto: 'Artesãos',
        titulo: 'Artesanato e trabalhos manuais',
        descricao:
            'Bordado, crochê, costura criativa e decoração feitos à mão em Barueri. Peças únicas para a casa, para presentear e para guardar.',
        exemplos: ['Bordado', 'Crochê', 'Costura criativa', 'Enxovais', 'Decoração'],
        rota: '/parceiros/artesaos',
        capa: '/imagens/marcadores/modelo-capa-artesaos.svg',
    },
    confeiteiros: {
        id: 'confeiteiros',
        nome: 'Confeiteiros e confeiteiras',
        nomeCurto: 'Confeiteiros',
        titulo: 'Confeitaria artesanal',
        descricao:
            'Bolos, doces e sobremesas preparados em casa por confeiteiros independentes da cidade, receitas de família, encomendas para festas e criações autorais.',
        exemplos: ['Bolos decorados', 'Doces', 'Sobremesas', 'Receitas de família'],
        rota: '/parceiros/confeiteiros',
        capa: '/imagens/marcadores/modelo-capa-confeiteiros.svg',
    },
};

/** `ORDEM_GRUPOS`: ordem em que os grupos aparecem na navegação e na página inicial. */
export const ORDEM_GRUPOS: readonly GrupoId[] = ['artesaos', 'confeiteiros'];

/** `LISTA_GRUPOS`: grupos já ordenados para percorrer com `@for`. */
export const LISTA_GRUPOS: readonly Grupo[] = ORDEM_GRUPOS.map((id) => GRUPOS[id]);
