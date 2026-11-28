import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

const NOME_DO_SITE = 'Vitrine Barueri';

/**
 * `SeoService`
 *
 * Centraliza o título da aba e os metadados de cada página (descrição,
 * `og:title` e `og:description`).
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
    private readonly titulo = inject(Title);
    private readonly meta = inject(Meta);

    /**
     * `definir`
     *
     * Define o título da página e, quando informada, a descrição usada por
     * buscadores e prévias de compartilhamento.
     *
     * @param titulo - Título da página (sem o nome do site).
     * @param descricao - Descrição para buscadores e compartilhamento.
     * @param absoluto - Quando `true`, não acrescenta "- Vitrine Barueri".
     */
    definir(titulo: string, descricao?: string, absoluto = false): void {
        const completo = absoluto ? titulo : `${titulo} - ${NOME_DO_SITE}`;
        this.titulo.setTitle(completo);

        if (descricao) {
            this.meta.updateTag({ name: 'description', content: descricao });
            this.meta.updateTag({ property: 'og:title', content: completo });
            this.meta.updateTag({ property: 'og:description', content: descricao });
        }
    }
}
