import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icone } from '../components/icone';
import { LISTA_GRUPOS } from '../data/grupos';
import { SeoService } from '../services/seo.service';

/**
 * `NaoEncontrado`
 *
 * Página 404: endereço que não corresponde a nenhuma rota. Oferece atalhos
 * para a página inicial e para as listas de participantes.
 */
@Component({
    selector: 'app-nao-encontrado',
    imports: [RouterLink, Icone],
    templateUrl: './nao-encontrado.html',
    styleUrl: './nao-encontrado.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NaoEncontrado {
    private readonly seo = inject(SeoService);

    /** Grupos sugeridos como atalho. */
    protected readonly grupos = LISTA_GRUPOS;

    constructor() {
        this.seo.definir(
            'Página não encontrada',
            'O endereço acessado não existe na Vitrine Barueri. Conheça os artesãos e confeiteiros participantes.',
        );
    }
}
