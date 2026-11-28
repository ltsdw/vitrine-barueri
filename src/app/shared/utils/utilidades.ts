/**
 * `linkWhatsApp`
 *
 * Monta um link do WhatsApp a partir de um telefone digitado livremente
 * ("11 9 1234 5678", "(11) 91234-5678", "+55 11 91234-5678"...).
 *
 * Números brasileiros com 10 ou 11 dígitos recebem o código do país (55).
 *
 * @param telefone - Telefone informado pelo parceiro, em qualquer formatação.
 * @param mensagem - Texto opcional que já vem preenchido na conversa.
 * @returns Link `wa.me` ou `undefined` quando não há dígitos suficientes.
 */
export function linkWhatsApp(telefone: string | undefined, mensagem?: string): string | undefined {
    if (!telefone) {
        return undefined;
    }

    let digitos = telefone.replace(/\D/g, '');

    if (digitos.length === 10 || digitos.length === 11) {
        digitos = `55${digitos}`;
    }

    if (digitos.length < 12) {
        return undefined;
    }

    const texto = mensagem ? `?text=${encodeURIComponent(mensagem)}` : '';
    return `https://wa.me/${digitos}${texto}`;
}

/**
 * `contar`
 *
 * Formata uma contagem com a palavra no singular ou no plural, evitando o
 * feio "1 parceiros".
 *
 * @param itens - Quantidade a exibir.
 * @param singular - Palavra usada quando `itens` é 1.
 * @param plural - Palavra usada nos demais casos (inclusive zero).
 * @returns Texto como "1 parceiro" ou "3 parceiros".
 */
export function contar(itens: number, singular: string, plural: string): string {
    return `${itens} ${itens === 1 ? singular : plural}`;
}

/**
 * `emSlug`
 *
 * Remove acentos e normaliza um texto para uso em URLs.
 *
 * @param texto - Nome ou texto livre (ex.: "João D’Ávila").
 * @returns Slug em minúsculas, sem acentos e separado por hífens.
 */
export function emSlug(texto: string): string {
    return texto
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}
