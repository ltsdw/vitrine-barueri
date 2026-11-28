import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * `Marca`
 *
 * Marca da vitrine: carregado de `public/marca.svg`. É puramente decorativa e fica oculta de leitores de tela.
 */
@Component({
    selector: 'app-marca',
    template: `<img src="marca.svg" alt="" aria-hidden="true" />`,
    styles: `
        :host {
            display: inline-flex;
            flex: none;
            width: 2.25rem;
            height: 2.25rem;
            color: var(--ink);
        }

        img {
            width: 100%;
            height: 100%;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Marca {}
