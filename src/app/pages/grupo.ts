import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoParceiro } from '../components/cartao-parceiro';
import { Icone } from '../components/icone';
import { LISTA_GRUPOS } from '../data/grupos';
import { ParceirosService } from '../services/parceiros.service';
import type { GrupoId } from '../models/grupo.model';
import { contar } from '../shared/utils/utilidades';
import { SeoService } from '../services/seo.service';

/**
 * `PaginaGrupo`
 *
 * Listagem de um grupo (/parceiros/artesaos ou /parceiros/confeiteiros).
 * O grupo chega pela rota via `data: { grupo: 'artesaos' }`.
 */
@Component({
    selector: 'app-grupo',
    imports: [RouterLink, CartaoParceiro, Icone],
    templateUrl: './grupo.html',
    styleUrl: './grupo.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        '[attr.data-grupo]': 'grupo()',
    },
})
export class PaginaGrupo {
    private readonly parceiros = inject(ParceirosService);
    private readonly seo = inject(SeoService);

    /** Grupo exibido, definido pela rota. */
    readonly grupo = input.required<GrupoId>();

    /** Textos, rota e capa do grupo. */
    protected readonly info = computed(() => this.parceiros.grupo(this.grupo()));

    /** Parceiros publicados no grupo. */
    protected readonly lista = computed(() => this.parceiros.lista(this.grupo()));

    /** Texto "1 parceiro publicado" / "3 parceiros publicados". */
    protected readonly contagem = computed(() =>
        contar(this.lista().length, 'parceiro publicado', 'parceiros publicados'),
    );

    /** O outro grupo, sugerido ao final da listagem. */
    protected readonly outroGrupo = computed(() =>
        LISTA_GRUPOS.find((grupo) => grupo.id !== this.grupo())!,
    );

    constructor() {
        effect(() => {
            const info = this.info();
            this.seo.definir(`${info.nome} de Barueri`, info.descricao);
        });
    }
}
