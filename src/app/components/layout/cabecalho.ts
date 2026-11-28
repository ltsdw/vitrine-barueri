import { BreakpointObserver } from '@angular/cdk/layout';
import {
    ChangeDetectionStrategy,
    Component,
    inject,
    signal,
    viewChild,
    ElementRef,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { Icone } from '../icone';
import { Marca } from '../marca';

/**
 * `Cabecalho`
 *
 * Cabeçalho fixo com marca, navegação principal e menu móvel acessível.
 * O menu fecha ao navegar, ao voltar para o layout de desktop e com Escape.
 */
@Component({
    selector: 'app-cabecalho',
    imports: [RouterLink, RouterLinkActive, Icone, Marca],
    templateUrl: './cabecalho.html',
    styleUrl: './cabecalho.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        '(document:keydown.escape)': 'fecharMenuPorEscape()',
    },
})
export class Cabecalho {
    private readonly router = inject(Router);
    private readonly breakpoint = inject(BreakpointObserver);
    private readonly botaoMenu = viewChild<ElementRef<HTMLButtonElement>>('botaoMenu');

    /** Estado de abertura do menu móvel. */
    protected readonly menuAberto = signal(false);

    constructor() {
        // O menu móvel some ao voltar para o layout de desktop.
        this.breakpoint
            .observe('(min-width: 900px)')
            .pipe(takeUntilDestroyed())
            .subscribe((estado) => {
                if (estado.matches) {
                    this.menuAberto.set(false);
                }
            });

        // Ao navegar, o menu fecha.
        this.router.events
            .pipe(
                filter((evento) => evento instanceof NavigationEnd),
                takeUntilDestroyed(),
            )
            .subscribe(() => this.menuAberto.set(false));
    }

    /**
     * `alternarMenu`
     *
     * Abre o menu móvel quando fechado e fecha quando aberto.
     */
    protected alternarMenu(): void {
        this.menuAberto.update((aberto) => !aberto);
    }

    /**
     * `fecharMenu`
     *
     * Fecha o menu móvel após um clique em um link de navegação.
     */
    protected fecharMenu(): void {
        this.menuAberto.set(false);
    }

    /**
     * `fecharMenuPorEscape`
     *
     * Fecha o menu com a tecla Escape e devolve o foco ao botão que o abriu.
     */
    protected fecharMenuPorEscape(): void {
        if (!this.menuAberto()) {
            return;
        }
        this.menuAberto.set(false);
        this.botaoMenu()?.nativeElement.focus();
    }
}
