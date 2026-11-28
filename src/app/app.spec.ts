import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

@Component({ template: '<p>página de teste</p>' })
class PaginaFalsa {}

// O jsdom não implementa matchMedia, usado pelo BreakpointObserver do cabeçalho.
beforeAll(() => {
    if (!window.matchMedia) {
        Object.defineProperty(window, 'matchMedia', {
            writable: true,
            value: (query: string) => ({
                matches: false,
                media: query,
                onchange: null,
                addEventListener: () => undefined,
                removeEventListener: () => undefined,
                addListener: () => undefined,
                removeListener: () => undefined,
                dispatchEvent: () => false,
            }),
        });
    }
});

describe('App', () => {
    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [App],
            providers: [provideRouter([{ path: '', component: PaginaFalsa }])],
        }).compileComponents();
    });

    it('cria a aplicação', () => {
        const fixture = TestBed.createComponent(App);
        expect(fixture.componentInstance).toBeTruthy();
    });

    it('renderiza as regiões principais da página', async () => {
        const fixture = TestBed.createComponent(App);
        fixture.detectChanges();
        await fixture.whenStable();

        const elemento = fixture.nativeElement as HTMLElement;

        expect(elemento.querySelector('a.pular-link')).toBeTruthy();
        expect(elemento.querySelector('app-cabecalho')).toBeTruthy();
        expect(elemento.querySelector('main#conteudo')?.getAttribute('tabindex')).toBe('-1');
        expect(elemento.querySelector('app-rodape')).toBeTruthy();
    });
});
