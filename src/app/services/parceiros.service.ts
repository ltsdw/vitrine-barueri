import { computed, Injectable, signal } from '@angular/core';
import { GRUPOS } from '../data/grupos';
import { PARCEIROS } from '../data/parceiros/registro';
import type { Grupo, GrupoId } from '../models/grupo.model';
import type { Parceiro } from '../models/parceiro.model';

/**
 * `ParceirosService`
 *
 * Acesso aos dados da vitrine.
 *
 * Os dados são estáticos (ficam no bundle), mas ficam em um signal para que
 * telas possam reagir caso, no futuro, os parceiros venham de uma API.
 */
@Injectable({ providedIn: 'root' })
export class ParceirosService {
    private readonly _todos = signal<readonly Parceiro[]>(PARCEIROS);

    /** Lista completa de parceiros registrados, somente leitura. */
    readonly todos = this._todos.asReadonly();

    /** Quantidade total de parceiros publicados. */
    readonly total = computed(() => this.todos().length);

    /** Parceiros separados por grupo, na ordem em que foram registrados. */
    readonly porGrupo = computed<Record<GrupoId, readonly Parceiro[]>>(() => {
        const agrupados: Record<GrupoId, Parceiro[]> = { artesaos: [], confeiteiros: [] };

        for (const parceiro of this.todos()) {
            agrupados[parceiro.grupo].push(parceiro);
        }

        return agrupados;
    });

    /**
     * `lista`
     *
     * Retorna os parceiros de um grupo, na ordem em que foram registrados.
     *
     * @param grupo - Identificador do grupo ("artesaos" ou "confeiteiros").
     * @returns Lista de parceiros do grupo (vazia quando não há participantes).
     */
    lista(grupo: GrupoId): readonly Parceiro[] {
        return this.porGrupo()[grupo];
    }

    /**
     * `quantidade`
     *
     * Conta quantos parceiros estão publicados em um grupo.
     *
     * @param grupo - Identificador do grupo.
     * @returns Número de parceiros do grupo.
     */
    quantidade(grupo: GrupoId): number {
        return this.lista(grupo).length;
    }

    /**
     * `grupo`
     *
     * Busca os metadados de um grupo.
     *
     * @param id - Identificador do grupo.
     * @returns Textos, rota e capa do grupo.
     */
    grupo(id: GrupoId): Grupo {
        return GRUPOS[id];
    }

    /**
     * `grupoDoParceiro`
     *
     * Descobre a qual grupo um parceiro pertence.
     *
     * @param parceiro - Parceiro consultado.
     * @returns Metadados do grupo do parceiro.
     */
    grupoDoParceiro(parceiro: Parceiro): Grupo {
        return GRUPOS[parceiro.grupo];
    }

    /**
     * `buscar`
     *
     * Procura um parceiro pelo slug usado na URL.
     *
     * @param slug - Identificador do parceiro (ex.: "maria-silva").
     * @returns O parceiro encontrado ou `undefined` quando não existe.
     */
    buscar(slug: string): Parceiro | undefined {
        return this.todos().find((parceiro) => parceiro.slug === slug);
    }

    /**
     * `relacionados`
     *
     * Lista outros parceiros do mesmo grupo, para a seção "conheça também".
     *
     * @param parceiro - Parceiro de referência, excluído do resultado.
     * @param limite - Quantidade máxima de sugestões (padrão: 2).
     * @returns Até `limite` parceiros do mesmo grupo.
     */
    relacionados(parceiro: Parceiro, limite = 2): readonly Parceiro[] {
        return this.lista(parceiro.grupo)
            .filter((outro) => outro.slug !== parceiro.slug)
            .slice(0, limite);
    }

    /**
     * `capaDoGrupo`
     *
     * Escolhe a imagem de capa de um grupo: a primeira foto de obra disponível
     * ou a capa reservada definida em `GRUPOS`.
     *
     * @param grupo - Identificador do grupo.
     * @returns Caminho da imagem de capa.
     */
    capaDoGrupo(grupo: GrupoId): string {
        const comFoto = this.lista(grupo).find((parceiro) => parceiro.obras.length > 0);
        return comFoto?.obras[0]?.imagem ?? GRUPOS[grupo].capa;
    }
}
