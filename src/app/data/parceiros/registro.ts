import { mariaSilva } from './maria-silva/maria-silva';
import type { Parceiro } from '../../models/parceiro.model';

/**
 * `PARCEIROS`
 *
 * Registro de participantes da vitrine.
 *
 * Para publicar um novo parceiro:
 *   1. copie `data/parceiros/_modelo/` para `data/parceiros/<slug>/`;
 *   2. renomeie o arquivo de dados para `<slug>.ts` e preencha os campos;
 *   3. copie as fotos para `public/imagens/parceiros/<slug>/`;
 *   4. importe o objeto abaixo e adicione-o ao array.
 *
 * Passo a passo completo em `data/parceiros/_modelo/LEIA-ME.md`.
 */
export const PARCEIROS: readonly Parceiro[] = [
    mariaSilva,
    // Adicione novos parceiros aqui:
    // anaConfeiteira,
];
