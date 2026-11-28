import { contar, emSlug, linkWhatsApp } from './utilidades';

describe('linkWhatsApp', () => {
    it('adiciona o código do país a números brasileiros com DDD', () => {
        expect(linkWhatsApp('11 9 1234 5678')).toBe('https://wa.me/5511912345678');
        expect(linkWhatsApp('(11) 91234-5678')).toBe('https://wa.me/5511912345678');
        expect(linkWhatsApp('+55 11 91234-5678')).toBe('https://wa.me/5511912345678');
    });

    it('mantém números já internacionais', () => {
        expect(linkWhatsApp('+351 912 345 678')).toBe('https://wa.me/351912345678');
    });

    it('codifica a mensagem inicial', () => {
        expect(linkWhatsApp('11 91234-5678', 'Olá, Maria!')).toBe(
            'https://wa.me/5511912345678?text=Ol%C3%A1%2C%20Maria!',
        );
    });

    it('retorna undefined quando o telefone é ausente ou curto demais', () => {
        expect(linkWhatsApp(undefined)).toBeUndefined();
        expect(linkWhatsApp('')).toBeUndefined();
        expect(linkWhatsApp('1234-5678')).toBeUndefined();
    });
});

describe('contar', () => {
    it('usa o singular para um item', () => {
        expect(contar(1, 'parceiro publicado', 'parceiros publicados')).toBe(
            '1 parceiro publicado',
        );
    });

    it('usa o plural para zero ou vários', () => {
        expect(contar(0, 'parceiro', 'parceiros')).toBe('0 parceiros');
        expect(contar(3, 'parceiro', 'parceiros')).toBe('3 parceiros');
    });
});

describe('emSlug', () => {
    it('normaliza nome com acentos e espaços', () => {
        expect(emSlug('  Maria Silva ')).toBe('maria-silva');
        expect(emSlug('Ação & Cia.')).toBe('acao-cia');
        expect(emSlug('João D’Ávila')).toBe('joao-d-avila');
    });
});
