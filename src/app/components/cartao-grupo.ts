import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Grupo } from '../models/grupo.model';
import { contar } from '../shared/utils/utilidades';
import { Foto } from './foto';
import { Icone } from './icone';

/**
 * `CartaoGrupo`
 *
 * Cartão de categoria usado na página inicial, com capa, contagem de
 * participantes e exemplos de técnicas.
 */
@Component({
    selector: 'app-cartao-grupo',
    imports: [RouterLink, Foto, Icone],
    templateUrl: './cartao-grupo.html',
    styleUrl: './cartao-grupo.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        '[attr.data-grupo]': 'grupo().id',
    },
})
export class CartaoGrupo {
    /** Grupo representado pelo cartão. */
    readonly grupo = input.required<Grupo>();

    /** Quantidade de parceiros publicados no grupo. */
    readonly quantidade = input(0);

    /** Caminho da imagem de capa. */
    readonly capa = input.required<string>();

    /** Texto "1 parceiro" / "3 parceiros". */
    protected readonly contagem = computed(() =>
        contar(this.quantidade(), 'parceiro', 'parceiros'),
    );

    /** Indica que o grupo ainda não tem participantes publicados. */
    protected readonly vazio = computed(() => this.quantidade() === 0);

    /** Até três exemplos de técnicas exibidos como etiquetas. */
    protected readonly exemplos = computed(() => this.grupo().exemplos.slice(0, 3));
}
