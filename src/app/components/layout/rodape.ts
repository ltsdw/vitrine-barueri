import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Marca } from '../marca';

/**
 * `Rodape`
 *
 * Rodapé institucional com marca, links úteis, aviso de autorização de imagem
 * e o ano corrente.
 */
@Component({
    selector: 'app-rodape',
    imports: [RouterLink, Marca],
    templateUrl: './rodape.html',
    styleUrl: './rodape.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Rodape {
    /** Ano corrente, exibido no aviso de copyright. */
    protected readonly ano = new Date().getFullYear();
}
