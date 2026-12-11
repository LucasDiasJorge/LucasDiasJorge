/** @titulo Página
 * A moldura de toda tela: largura, cabeçalho e painéis. */
import { SafeHtml, html } from '../core.js';
import { cx } from './shared.js';
import type { Content } from './shared.js';

export interface PageProps {
  /** Cabeçalho e blocos da tela, na ordem em que aparecem. */
  content: Content;
  /** Largura máxima: 920, 1180 ou 1500 px. @padrao 'normal' */
  width?: 'narrow' | 'normal' | 'wide';
}
/**
 * Centraliza o conteúdo e limita a largura para a linha não ficar longa demais.
 * @quando Em toda tela, como único filho de `<main class="view">`.
 * @evite Pôr uma página dentro de outra.
 * @acessibilidade Não cria landmark: o `<main>` é da casca do app.
 * @example
 * page({
 *   width: 'narrow',
 *   content: [pageHead({ title: 'Configurações' }), panel({ title: 'Aparência', content: 'Tema, fonte e cor.' })],
 * })
 */
export function page({ content, width = 'normal' }: PageProps): SafeHtml {
  return html`<div class="${cx('page', width !== 'normal' && `page-${width}`)}">${content}</div>`;
}

export interface PageHeadProps {
  /** Título da tela; vira o único `<h1>`. */
  title: string;
  /** Uma linha de contexto, apagada, embaixo do título. */
  subtitle?: string;
  /** Botões à direita; descem de linha quando falta espaço. */
  actions?: Content;
}
/**
 * Título da tela, uma linha de contexto e as ações principais.
 * @quando No topo de toda tela, uma vez só.
 * @evite Mais de um botão primário, ou repetir no subtítulo o que o título já diz.
 * @acessibilidade Gera o `<h1>`. As seções abaixo devem começar em `<h2>`.
 * @example
 * pageHead({
 *   title: 'Biblioteca',
 *   subtitle: '142 estudos · 38 ainda não abertos',
 *   actions: [button({ label: 'Organizar' }), button({ label: 'Adicionar estudo', variant: 'primary' })],
 * })
 */
export function pageHead({ title, subtitle, actions }: PageHeadProps): SafeHtml {
  return html`<header class="page-head"><div class="grow"><h1>${title}</h1>${subtitle ? html`<p class="muted">${subtitle}</p>` : ''}</div>${actions ? html`<div class="row row-wrap">${actions}</div>` : ''}</header>`;
}

export interface PanelProps {
  /** Assunto do painel; vira `<h2>`. */
  title?: string;
  /** Nota apagada (ou selo) à direita do título. */
  note?: Content;
  /** O que vai dentro. */
  content: Content;
}
/**
 * Caixa que agrupa um assunto, um tom acima do fundo.
 * @quando Para agrupar campos, dados ou um gráfico sobre a mesma coisa.
 * @evite Painel dentro de painel, ou um painel para cada item de lista (use `card` ou `miniList`).
 * @acessibilidade É um `<section>` com `<h2>`: aparece na navegação por títulos do leitor de tela.
 * @example
 * panel({ title: 'Foco por dia', note: 'últimos 7 dias', content: 'O gráfico vai aqui.' })
 */
export function panel({ title, note, content }: PanelProps): SafeHtml {
  return html`<section class="panel">${title ? html`<div class="panel-head"><h2>${title}</h2>${note ? html`<span class="small muted">${note}</span>` : ''}</div>` : ''}${content}</section>`;
}
