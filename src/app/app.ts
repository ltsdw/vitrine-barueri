import { ChangeDetectionStrategy, Component, ElementRef, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { Cabecalho } from './components/layout/cabecalho';
import { Rodape } from './components/layout/rodape';

/**
 * `App`
 *
 * Componente raiz: link de pular para o conteúdo, cabeçalho, `<main>` com a
 * rota ativa e rodapé. Também move o foco para o conteúdo a cada navegação.
 */
@Component({
    selector: 'app-root',
    imports: [RouterOutlet, Cabecalho, Rodape],
    templateUrl: './app.html',
    styleUrl: './app.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
    private readonly router = inject(Router);
    private readonly conteudo = viewChild<ElementRef<HTMLElement>>('conteudo');
    private primeiraNavegacao = true;

    constructor() {
        // Em sites de página única, o foco fica preso no link clicado. Ao trocar
        // de rota, movemos o foco para o conteúdo. Leitores de tela anunciam a
        // nova página a partir daí. Na carga inicial, não mexemos no foco.
        this.router.events
            .pipe(
                filter((evento) => evento instanceof NavigationEnd),
                takeUntilDestroyed(),
            )
            .subscribe(() => {
                if (this.primeiraNavegacao) {
                    this.primeiraNavegacao = false;
                    return;
                }
                this.conteudo()?.nativeElement.focus({ preventScroll: true });
            });
    }
}
