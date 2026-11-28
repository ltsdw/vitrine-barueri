import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartaoParceiro } from '../components/cartao-parceiro';
import { Foto } from '../components/foto';
import { Icone } from '../components/icone';
import { LISTA_GRUPOS } from '../data/grupos';
import { NaoEncontrado } from './nao-encontrado';
import { ParceirosService } from '../services/parceiros.service';
import { linkWhatsApp } from '../shared/utils/utilidades';
import { SeoService } from '../services/seo.service';

/**
 * `PaginaParceiro`
 *
 * Perfil de um parceiro em /:slug.
 *
 * Todo o conteúdo vem do registro em `data/parceiros/`. Campos opcionais
 * (desde, preço, prazo, encomenda, redes) simplesmente não são exibidos quando
 * ausentes. Quando o slug não existe, renderiza a página 404.
 */
@Component({
    selector: 'app-parceiro',
    imports: [RouterLink, CartaoParceiro, Foto, Icone, NaoEncontrado],
    templateUrl: './parceiro.html',
    styleUrl: './parceiro.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginaParceiro {
    private readonly parceiros = inject(ParceirosService);
    private readonly seo = inject(SeoService);

    /** Slug do parceiro, definido pela rota (ex.: "maria-silva"). */
    readonly slug = input.required<string>();

    /**
     * `visao`
     *
     * Reúne tudo o que o perfil precisa: o parceiro encontrado, seu grupo,
     * links prontos de WhatsApp/Instagram/e-mail, sugestões relacionadas e o
     * outro grupo. Retorna `null` quando o slug não existe.
     */
    protected readonly visao = computed(() => {
        const parceiro = this.parceiros.buscar(this.slug());

        if (!parceiro) {
            return null;
        }

        const grupo = this.parceiros.grupoDoParceiro(parceiro);
        const anos = parceiro.desde ? new Date().getFullYear() - parceiro.desde : null;
        const instagram = parceiro.contato.instagram?.replace(/^@/, '');

        return {
            parceiro,
            grupo,
            anos,
            whatsapp: linkWhatsApp(parceiro.contato.whatsapp, parceiro.contato.whatsappMensagem),
            instagramUrl: instagram ? `https://www.instagram.com/${instagram}` : undefined,
            emailUrl: parceiro.contato.email ? `mailto:${parceiro.contato.email}` : undefined,
            relacionados: this.parceiros.relacionados(parceiro),
            outroGrupo:
                LISTA_GRUPOS.find((outro) => outro.id !== parceiro.grupo) ?? LISTA_GRUPOS[0],
        };
    });

    constructor() {
        effect(() => {
            const visao = this.visao();

            if (!visao) {
                // A página 404 cuidada pelo componente `NaoEncontrado` define o título.
                return;
            }

            this.seo.definir(
                `${visao.parceiro.nome} - ${visao.parceiro.oficio}`,
                visao.parceiro.resumo,
            );
        });
    }
}
