/** @titulo Navegação
 * Abas, filtros ativos, seleção em lote e menu. */
import { SafeHtml, html } from '../core.js';
import { button, chip } from './controls.js';
import { attrs, cx, safeHref } from './shared.js';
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
export function tabs({ label, items, current }: TabsProps): SafeHtml {
  return html`<nav class="st-tabs" aria-label="${label}">${items.map((t) => html`<a href="${safeHref(t.href)}"${attrs({ class: t.href === current && 'is-on', 'aria-current': t.href === current && 'page' })}>${t.label}</a>`)}</nav>`;
}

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
export function activeFilters({ filters }: ActiveFiltersProps): SafeHtml {
  if (!filters.length) return html``;
  return html`<div class="active-filters"><span class="small muted">Filtrando por:</span>${filters.map((f) => chip({ label: f.label, filter: true, remove: f.id }))}${button({ label: 'Limpar filtros', variant: 'ghost', size: 'sm', attrs: { 'data-clear-filters': true } })}</div>`;
}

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
export function bulkBar({ count, actions }: BulkBarProps): SafeHtml {
  return html`<div class="bulk-bar" role="region" aria-label="Seleção em lote"><b>${count} ${count === 1 ? 'selecionado' : 'selecionados'}</b><span class="spacer"></span>${actions}</div>`;
}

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
export function menu({ label, items }: MenuProps): SafeHtml {
  return html`<details class="menu"><summary class="btn">${label}</summary><div class="menu-list">${items.map((item, at) => {
    const cls = cx('menu-item', item.danger && 'is-danger');
    const line = item.danger && at > 0 && !items[at - 1].danger ? html`<div class="menu-sep"></div>` : '';
    return item.href != null
      ? html`${line}<a class="${cls}" href="${safeHref(item.href)}"${attrs(item.attrs)}>${item.label}</a>`
      : html`${line}<button type="button" class="${cls}"${attrs(item.attrs)}>${item.label}</button>`;
  })}</div></details>`;
}
