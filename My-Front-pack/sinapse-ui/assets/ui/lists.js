/** @titulo Listas
 * Cartões, linhas compactas e o estado vazio. */
import { SafeHtml, html } from '../core.js';
import { progress } from './controls.js';
import { attrs, cx, safeColor, safeHref } from './shared.js';
/**
 * Cartão de um item navegável.
 * @quando Para itens com título, categoria e estado, em grade.
 * @evite Listas densas, com dezenas de itens: use `miniList`.
 * @acessibilidade É um `<article>`; as ações continuam alcançáveis pelo teclado mesmo quando discretas.
 * @example
 * cards({ items: [
 *   card({
 *     title: 'Designing Data-Intensive Applications', href: '#/estudo/1', meta: 'Martin Kleppmann · 8 h', color: '#bf5af2', progress: 62,
 *     top: [chip({ label: 'Arquitetura', color: '#bf5af2' }), badge({ label: '◐ Estudando', tone: 'doing' })],
 *     actions: iconButton({ label: 'Importante', icon: 'star', tone: 'star', pressed: true }),
 *   }),
 *   card({ title: 'TDD na prática', href: '#/estudo/2', meta: 'Maurício Aniche · 42 min', state: 'done', top: badge({ label: '✓ Estudado', tone: 'done' }) }),
 * ] })
 */
export function card({ title, href, color, top, meta, chips, progress: value, actions, state }) {
    return html `<article class="${cx('card', state && `is-${state}`)}"${attrs({ style: color ? `--cat:${safeColor(color)}` : null })}><div class="card-body">${top ? html `<div class="card-top">${top}</div>` : ''}<a class="card-title" href="${safeHref(href)}">${title}</a>${meta ? html `<div class="card-meta">${meta}</div>` : ''}${chips ? html `<div class="chips">${chips}</div>` : ''}${value != null ? progress({ value, label: title }) : ''}</div>${actions ? html `<div class="card-actions">${actions}</div>` : ''}</article>`;
}
/**
 * Grade (ou lista) de cartões.
 * @quando Em volta de um ou mais `card`.
 * @evite Deixar vazia: sem itens, mostre `emptyState`.
 * @acessibilidade A ordem de leitura é a mesma em grade e em lista.
 * @example
 * cards({ layout: 'list', items: [
 *   card({ title: 'Kafka em 10 minutos', href: '#/1', meta: 'Vídeo · 10 min' }),
 *   card({ title: 'O que é um índice', href: '#/2', meta: 'Artigo · 6 min' }),
 * ] })
 */
export function cards({ items, layout = 'grid' }) {
    return html `<div class="${cx('cards', layout === 'list' && 'cards-list')}">${items}</div>`;
}
/**
 * Lista compacta, uma linha por item.
 * @quando Para listas densas, como "Para hoje", normalmente dentro de um `panel`.
 * @evite Textos longos: título e detalhe cortam em uma linha.
 * @acessibilidade O emoji é decorativo: escreva o tipo em `meta`.
 * @example
 * miniList({ items: [
 *   { icon: '📄', title: 'Event sourcing sem dor de cabeça', href: '#/estudo/3', meta: 'Artigo · 12 min', actions: iconButton({ label: 'Marcar como estudado', icon: 'check' }) },
 *   { icon: '🎥', title: 'Kafka em 10 minutos', href: '#/estudo/4', meta: 'Vídeo · 10 min' },
 * ] })
 */
export function miniList({ items }) {
    return html `<div class="mini-list">${items.map((i) => html `<div class="mini"><span class="mini-type" aria-hidden="true">${i.icon}</span><div class="grow"><a class="mini-title" href="${safeHref(i.href)}">${i.title}</a>${i.meta ? html `<div class="mini-meta">${i.meta}</div>` : ''}</div>${i.actions ? html `<div class="mini-actions">${i.actions}</div>` : ''}</div>`)}</div>`;
}
/**
 * O que mostrar quando não há nada.
 * @quando Em toda lista, tabela ou busca sem resultado.
 * @evite Só "Nenhum resultado": diga como sair dali.
 * @acessibilidade O emoji é decorativo; o título é um `<h3>`.
 * @example
 * emptyState({
 *   title: 'Nenhum estudo por aqui ainda',
 *   text: 'Cole um link ou solte um PDF.',
 *   action: button({ label: 'Adicionar estudo', variant: 'primary' }),
 * })
 */
export function emptyState({ title, icon = '📭', text, action }) {
    return html `<div class="empty"><div class="empty-icon" aria-hidden="true">${icon}</div><h3>${title}</h3>${text ? html `<p class="muted">${text}</p>` : ''}${action ? html `<div class="row row-wrap center">${action}</div>` : ''}</div>`;
}
