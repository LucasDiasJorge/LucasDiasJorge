/** @titulo Formulários
 * Campos com rótulo, ajuda e caixas de seleção. */
import { SafeHtml, html } from '../core.js';
import { attrs } from './shared.js';
import type { Attrs, Content } from './shared.js';

export interface FieldOption {
  /** O valor enviado. */
  value: string;
  /** O texto que a pessoa lê. */
  label: string;
}
export interface FieldProps {
  /** `id` do controle, único na página. Também vira o `name`. */
  id: string;
  /** Rótulo em cima do campo. */
  label: string;
  /** Que controle desenhar. @padrao 'text' */
  type?: 'text' | 'search' | 'email' | 'url' | 'password' | 'number' | 'date' | 'color' | 'textarea' | 'select';
  /** Valor inicial; no `select`, o `value` da opção escolhida. */
  value?: string | number;
  /** Exemplo dentro do campo vazio. Não substitui o rótulo. */
  placeholder?: string;
  /** Ajuda embaixo do campo. */
  hint?: string;
  /** Escreve "(opcional)" no rótulo. @padrao false */
  optional?: boolean;
  /** As opções, quando `type` é `select`. */
  options?: readonly FieldOption[];
  /** Atributos extras do controle, como `required` e `maxlength`. */
  attrs?: Attrs;
}
/**
 * Campo de formulário completo: rótulo, controle e ajuda.
 * @quando Para qualquer entrada de texto, número, data, cor ou escolha em lista.
 * @evite Asterisco de obrigatório: marque os opcionais. E `placeholder` no lugar do rótulo.
 * @acessibilidade Liga `label` e controle pelo `id`, e a ajuda por `aria-describedby`.
 * @example
 * fieldGrid({ fields: [
 *   field({ id: 'nome', label: 'Objetivo', placeholder: 'Ex.: virar tech lead', optional: true }),
 *   field({ id: 'tema', label: 'Tema', type: 'select', value: 'claro', hint: 'Vale só neste aparelho.', options: [
 *     { value: 'escuro', label: 'Escuro' },
 *     { value: 'claro', label: 'Claro' },
 *   ] }),
 * ] })
 */
export function field({ id, label, type = 'text', value, placeholder, hint, optional = false, options = [], attrs: extra }: FieldProps): SafeHtml {
  const common = { id, name: id, 'aria-describedby': hint ? `${id}-ajuda` : null };
  const control = type === 'textarea' ? html`<textarea${attrs({ ...common, placeholder, rows: 4, ...extra })}>${value}</textarea>`
    : type === 'select' ? html`<select${attrs({ ...common, ...extra })}>${options.map((o) => html`<option${attrs({ value: o.value, selected: value != null && o.value === String(value) })}>${o.label}</option>`)}</select>`
    : html`<input${attrs({ ...common, type, value, placeholder, ...extra })} />`;
  return html`<div class="field"><label for="${id}">${label}${optional ? html` <span class="faint">(opcional)</span>` : ''}</label>${control}${hint ? html`<p class="small faint" id="${id}-ajuda">${hint}</p>` : ''}</div>`;
}

export interface FieldGridProps {
  /** Os `field` lado a lado. */
  fields: Content;
}
/**
 * Põe campos curtos lado a lado, em colunas que quebram sozinhas.
 * @quando Para dois ou mais campos curtos do mesmo assunto.
 * @evite Textos longos (`textarea`), que pedem a largura toda.
 * @acessibilidade A ordem de leitura é a ordem da lista.
 * @example
 * fieldGrid({ fields: [
 *   field({ id: 'inicio', label: 'Início', type: 'date' }),
 *   field({ id: 'horas', label: 'Horas por dia', type: 'number', value: 2 }),
 * ] })
 */
export function fieldGrid({ fields }: FieldGridProps): SafeHtml {
  return html`<div class="field-grid">${fields}</div>`;
}

export interface CheckProps {
  /** O que fica ligado quando marcado. */
  label: string;
  /** `name` do controle. Nos `radio` do mesmo grupo, repita. */
  name: string;
  /** Várias escolhas (`checkbox`) ou uma só (`radio`). @padrao 'checkbox' */
  type?: 'checkbox' | 'radio';
  /** O valor enviado; diferencia os `radio` do mesmo grupo. */
  value?: string;
  /** Já começa marcado. @padrao false */
  checked?: boolean;
}
/**
 * Caixa de seleção ou opção única, com o texto clicável.
 * @quando Para ligar e desligar, ou escolher entre poucas opções.
 * @evite Rótulo negativo ("Não enviar"): diga o que acontece ao marcar.
 * @acessibilidade O `<label>` envolve o controle, então o texto também é clicável.
 * @example
 * [
 *   check({ name: 'som', label: 'Tocar um som ao concluir um foco', checked: true }),
 *   check({ name: 'formato', type: 'radio', value: 'zip', label: 'Completo (.zip)', checked: true }),
 *   check({ name: 'formato', type: 'radio', value: 'json', label: 'Só dados (.json)' }),
 * ]
 */
export function check({ label, name, type = 'checkbox', value, checked = false }: CheckProps): SafeHtml {
  return html`<label class="check"><input${attrs({ type, name, value, checked })} /> ${label}</label>`;
}
