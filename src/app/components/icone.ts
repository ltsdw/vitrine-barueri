import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * `NomeIcone`
 *
 * Nomes dos ícones disponíveis no componente `Icone`.
 */
export type NomeIcone =
    | 'seta'
    | 'seta-esquerda'
    | 'menu'
    | 'fechar'
    | 'pin'
    | 'relogio'
    | 'etiqueta'
    | 'whatsapp'
    | 'instagram'
    | 'email'
    | 'agulha';

/**
 * `Icone`
 *
 * Ícones desenhados em svg inline. Não dependem de fonte de ícones nem de
 * requisições externas.
 */
@Component({
    selector: 'app-icone',
    templateUrl: './icone.html',
    styleUrl: './icone.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        'aria-hidden': 'true',
    },
})
export class Icone {
    /** Nome do ícone a exibir. */
    readonly nome = input.required<NomeIcone>();

    /** Tamanho em pixels (padrão: 20). */
    readonly tamanho = input(20);
}
