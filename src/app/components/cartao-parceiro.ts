import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Parceiro } from '../models/parceiro.model';
import { Foto } from './foto';
import { Icone } from './icone';

/**
 * `CartaoParceiro`
 *
 * Cartão de um parceiro na listagem do grupo e nas sugestões do perfil.
 * Aplicar `data-grupo` no host permite que o tema da categoria pinte o cartão.
 */
@Component({
    selector: 'app-cartao-parceiro',
    imports: [RouterLink, Foto, Icone],
    templateUrl: './cartao-parceiro.html',
    styleUrl: './cartao-parceiro.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        '[attr.data-grupo]': 'parceiro().grupo',
    },
})
export class CartaoParceiro {
    /** Parceiro exibido no cartão. */
    readonly parceiro = input.required<Parceiro>();

    /** Até três imagens de obras aparecem como prévia na listagem. */
    protected readonly previas = computed(() => this.parceiro().obras.slice(0, 3));
}
