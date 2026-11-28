import { Routes } from '@angular/router';
import { Home } from './pages/home';
import { NaoEncontrado } from './pages/nao-encontrado';
import { PaginaGrupo } from './pages/grupo';
import { PaginaParceiro } from './pages/parceiro';

/**
 * `routes`
 *
 * Rotas públicas:
 *   /                        página inicial
 *   /parceiros/artesaos      lista do grupo
 *   /parceiros/confeiteiros  lista do grupo
 *   /:slug                   perfil do parceiro (ex.: /maria-silva)
 *   **                       página não encontrada
 *
 * Rotas estáticas vêm antes de `:slug`.
 */
export const routes: Routes = [
    { path: '', component: Home },
    { path: 'parceiros/artesaos', component: PaginaGrupo, data: { grupo: 'artesaos' } },
    { path: 'parceiros/confeiteiros', component: PaginaGrupo, data: { grupo: 'confeiteiros' } },
    { path: ':slug', component: PaginaParceiro },
    { path: '**', component: NaoEncontrado },
];
