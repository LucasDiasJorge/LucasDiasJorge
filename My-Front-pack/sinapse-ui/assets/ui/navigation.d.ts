/** @titulo Navegação
 * Abas, filtros ativos, seleção em lote e menu. */
import { SafeHtml } from '../core.js';
import type { Attrs, Content } from './shared.js';
export interface TabItem {
    /** O nome da tela. */
    label: string;
    /** O endereço da tela. */
    href: string;
}
export interface TabsProps {
    /** Nome do grupo para o leitor de tela: "Seções de Estudar". */
    label: string;
    /** As telas irmãs. */
    items: readonly TabItem[];
    /** O `href` da tela aberta. */
    current: string;
}
/**
 * Navega entre telas irmãs.
 * @quando Quando uma seção se divide em 2 a 5 telas.
 * @evite Filtrar a mesma lista: use `pills`.
 * @acessibilidade É um `<nav>` de links; a tela aberta leva `aria-current="page"`.
 * @example
 * tabs({ label: 'Seções de Estudar', current: '#/estudar', items: [{ label: 'Início', href: '#/estudar' }, { label: 'Curso', href: '#/curso' }] })
 */
export declare function tabs({ label, items, current }: TabsProps): SafeHtml;
export interface ActiveFilter {
    /** Vai em `data-remove` no ×. */
    id: string;
    /** O filtro por extenso. */
    label: string;
}
export interface ActiveFiltersProps {
    /** Os filtros ligados; sem nenhum, não desenha nada. */
    filters: readonly ActiveFilter[];
}
/**
 * Mostra por que a lista está curta, e deixa tirar cada filtro.
 * @quando Logo acima de uma lista filtrada.
 * @evite Esconder filtros ligados atrás de um painel fechado.
 * @acessibilidade Cada × diz qual filtro remove. "Limpar filtros" tem `data-clear-filters` para você ligar o clique.
 * @example
 * activeFilters({ filters: [{ id: 'area', label: 'Arquitetura' }, { id: 'importante', label: 'Só importantes' }] })
 */
export declare function activeFilters({ filters }: ActiveFiltersProps): SafeHtml;
export interface BulkBarProps {
    /** Quantos itens estão selecionados. */
    count: number;
    /** Os botões que valem para todos os selecionados. */
    actions: Content;
}
/**
 * Ações para os itens selecionados.
 * @quando Acima da lista, enquanto houver seleção.
 * @evite Deixar sem "Cancelar": a pessoa precisa conseguir limpar a seleção.
 * @acessibilidade É uma região com nome, fácil de achar pelo leitor de tela.
 * @example
 * bulkBar({ count: 3, actions: [
 *   button({ label: 'Descartar', variant: 'danger', size: 'sm' }),
 *   button({ label: 'Cancelar', variant: 'ghost', size: 'sm' }),
 * ] })
 */
export declare function bulkBar({ count, actions }: BulkBarProps): SafeHtml;
export interface MenuItem {
    /** Verbo + objeto. */
    label: string;
    /** Com `href` é link; sem, é botão. */
    href?: string;
    /** Ação destrutiva: fica em vermelho, depois de uma linha. @padrao false */
    danger?: boolean;
    /** Atributos extras, como `data-*`, para achar o item no clique. */
    attrs?: Attrs;
}
export interface MenuProps {
    /** O texto do botão que abre. */
    label: string;
    /** Os itens; deixe os destrutivos por último. */
    items: readonly MenuItem[];
}
/**
 * Menu suspenso de ações secundárias.
 * @quando Para juntar ações que não merecem um botão à vista.
 * @evite Esconder a ação principal, ou um menu de um item só.
 * @acessibilidade Usa `<details>`: abre com Enter ou Espaço, sem JavaScript. Não fecha sozinho ao clicar fora.
 * @example
 * menu({ label: 'Mais ações ▾', items: [
 *   { label: 'Abrir o original', href: '#/estudo/1' },
 *   { label: 'Gerar resumo' },
 *   { label: 'Excluir', danger: true },
 * ] })
 */
export declare function menu({ label, items }: MenuProps): SafeHtml;
