import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoGrupo } from '../components/cartao-grupo';
import { CartaoParceiro } from '../components/cartao-parceiro';
import { Foto } from '../components/foto';
import { Icone } from '../components/icone';
import { LISTA_GRUPOS } from '../data/grupos';
import { ParceirosService } from '../services/parceiros.service';
import { SeoService } from '../services/seo.service';

/**
 * `Home`
 *
 * Página inicial: apresentação do projeto, categorias e parceiros publicados.
 * Define também o título e a descrição padrão do site.
 */
@Component({
    selector: 'app-home',
    imports: [RouterLink, CartaoGrupo, CartaoParceiro, Foto, Icone],
    templateUrl: './home.html',
    styleUrl: './home.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
    private readonly parceiros = inject(ParceirosService);
    private readonly seo = inject(SeoService);

    /** Grupos na ordem de exibição. */
    protected readonly grupos = LISTA_GRUPOS;

    /** Lista completa de parceiros. */
    protected readonly todos = this.parceiros.todos;

    /** Quantidade total de parceiros publicados. */
    protected readonly total = this.parceiros.total;

    /** Duas fotos para a colagem do topo; cai no marcador se não houver. */
    protected readonly colagem = computed(() => {
        const primeiroComFotos = this.todos().find((parceiro) => parceiro.obras.length > 0);
        const fotos = primeiroComFotos?.obras.map((obra) => obra.imagem) ?? [];

        return {
            principal: fotos[0] ?? '/imagens/marcadores/modelo-obra.svg',
            secundaria: fotos[1] ?? '/imagens/marcadores/modelo-obra-2.svg',
            credito: primeiroComFotos
                ? `Peças de ${primeiroComFotos.nome}`
                : 'Imagens ilustrativas',
        };
    });

    constructor() {
        this.seo.definir(
            'Vitrine Digital de Produções Artesanais e Criativas de Barueri',
            'Conheça artesãos, artesãs e confeiteiros independentes de Barueri - SP. Peças feitas à mão, técnicas, preços e contato direto com quem produz.',
            true,
        );
    }

    /**
     * `quantidade`
     *
     * Quantos parceiros estão publicados em um grupo.
     *
     * @param grupoId - Identificador do grupo.
     * @returns Número de participantes da categoria.
     */
    protected quantidade(grupoId: 'artesaos' | 'confeiteiros'): number {
        return this.parceiros.quantidade(grupoId);
    }

    /**
     * `capa`
     *
     * Escolhe a imagem de capa de um grupo para o cartão da página inicial.
     *
     * @param grupoId - Identificador do grupo.
     * @returns Caminho da primeira foto de obra ou do marcador de capa.
     */
    protected capa(grupoId: 'artesaos' | 'confeiteiros'): string {
        return this.parceiros.capaDoGrupo(grupoId);
    }
}
