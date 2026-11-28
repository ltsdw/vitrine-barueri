import { TestBed } from '@angular/core/testing';
import { ParceirosService } from './parceiros.service';

describe('ParceirosService', () => {
    let servico: ParceirosService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        servico = TestBed.inject(ParceirosService);
    });

    it('expõe os parceiros registrados', () => {
        expect(servico.total()).toBeGreaterThan(0);
        expect(servico.todos().some((parceiro) => parceiro.slug === 'maria-silva')).toBe(true);
    });

    it('busca um parceiro pelo slug', () => {
        expect(servico.buscar('maria-silva')?.nome).toBe('Maria Silva');
        expect(servico.buscar('nao-existe')).toBeUndefined();
    });

    it('agrupa a lista por categoria', () => {
        const artesaos = servico.lista('artesaos');

        expect(artesaos.length).toBeGreaterThan(0);
        expect(artesaos.every((parceiro) => parceiro.grupo === 'artesaos')).toBe(true);
        expect(servico.quantidade('artesaos')).toBe(artesaos.length);
    });

    it('retorna o grupo de cada parceiro', () => {
        const maria = servico.buscar('maria-silva');

        if (!maria) {
            throw new Error('Maria Silva deveria estar registrada.');
        }

        expect(servico.grupoDoParceiro(maria).id).toBe('artesaos');
        expect(servico.grupo('confeiteiros').rota).toBe('/parceiros/confeiteiros');
    });

    it('não inclui o próprio parceiro na lista de relacionados', () => {
        const maria = servico.buscar('maria-silva');

        if (!maria) {
            throw new Error('Maria Silva deveria estar registrada.');
        }

        const relacionados = servico.relacionados(maria);
        expect(relacionados.every((outro) => outro.slug !== maria.slug)).toBe(true);
        expect(relacionados.length).toBeLessThanOrEqual(2);
    });

    it('usa a primeira obra do grupo como capa', () => {
        const maria = servico.buscar('maria-silva');

        if (!maria) {
            throw new Error('Maria Silva deveria estar registrada.');
        }

        expect(servico.capaDoGrupo('artesaos')).toBe(maria.obras[0]?.imagem);
    });
});
