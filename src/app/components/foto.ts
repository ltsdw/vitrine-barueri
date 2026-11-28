import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';

/**
 * `ProporcaoFoto`
 *
 * Proporções disponíveis para as molduras de imagem da vitrine.
 */
export type ProporcaoFoto = 'livre' | 'quadrada' | 'retrato' | 'paisagem' | 'panoramica';

/**
 * `Foto`
 *
 * Imagem da vitrine com proporção fixa (evita "pulos" de layout) e imagem de
 * reserva automática.
 *
 * Se o arquivo não existir ou falhar ao carregar, mostra um marcador SVG
 * explícito em vez de um ícone quebrado. Assim é possível preencher os dados
 * antes de receber as fotos.
 */
@Component({
    selector: 'app-foto',
    template: `
        <div class="moldura">
            <img
                [src]="fonte()"
                [alt]="alt()"
                [attr.loading]="carregar()"
                decoding="async"
                (error)="aoFalhar()"
            />
        </div>
    `,
    styleUrl: './foto.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        '[attr.data-proporcao]': 'proporcao()',
    },
})
export class Foto {
    /** Caminho da imagem principal. */
    readonly src = input.required<string>();

    /** Texto alternativo; use `''` para imagens decorativas ou redundantes. */
    readonly alt = input.required<string>();

    /** Proporção da moldura, que reserva o espaço antes do carregamento. */
    readonly proporcao = input<ProporcaoFoto>('livre');

    /** Estratégia de carregamento: `lazy` (padrão) ou `eager`. */
    readonly carregar = input<'lazy' | 'eager'>('lazy');

    /** Marcador exibido quando a imagem falha. */
    readonly reserva = input('/imagens/marcadores/modelo-obra.svg');

    /** Indica que a imagem principal não pôde ser carregada. */
    protected readonly falhou = signal(false);

    /** Caminho efetivamente exibido: a imagem original ou o marcador. */
    protected readonly fonte = computed(() => {
        if (this.falhou() || !this.src()) {
            return this.reserva();
        }
        return this.src();
    });

    /**
     * `aoFalhar`
     *
     * Marca a imagem como indisponível para que `fonte` passe a usar a reserva.
     */
    protected aoFalhar(): void {
        this.falhou.set(true);
    }
}
