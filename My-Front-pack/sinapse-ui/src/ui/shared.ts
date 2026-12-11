// Sinapse UI — o que todos os componentes tipados usam por dentro. Não faz parte da API pública (só os tipos são exportados).
import { SafeHtml, escapeHtml, raw } from '../core.js';

/** Conteúdo de um componente: texto (sempre escapado), HTML já seguro (html`` ou outro componente) ou uma lista dos dois. */
export type Content = string | number | SafeHtml | null | undefined | false | readonly Content[];
/** Atributos HTML extras. `true` escreve só o nome; `false`, `null` e `undefined` omitem o atributo. */
export type Attrs = Record<string, string | number | boolean | null | undefined>;

/** Monta ` nome="valor"` com o valor escapado. Recusa `on*` e nomes inválidos: eventos se ligam com addEventListener. */
export function attrs(values: Attrs = {}): SafeHtml {
  let out = '';
  for (const [name, value] of Object.entries(values)) {
    if (value == null || value === false) continue;
    if (!/^[a-z][\w:-]*$/i.test(name) || /^on/i.test(name)) throw new Error(`Sinapse UI: atributo "${name}" não é aceito em attrs`);
    out += value === true ? ` ${name}` : ` ${name}="${escapeHtml(value)}"`;
  }
  return raw(out);
}
/** Junta classes, pulando as vazias. */
export const cx = (...names: (string | false | null | undefined)[]): string => names.filter(Boolean).join(' ');
/** Limita a 0–100, para larguras e alturas em %. */
export const percent = (value: number): number => Math.max(0, Math.min(100, Math.round(Number(value) || 0)));
/** Deixa passar links comuns e troca por `#` os que executam código (javascript:, data:, vbscript:). */
export const safeHref = (href: string): string => (/^(javascript|data|vbscript):/i.test(href.replace(/[\u0000- ]/g, '')) ? '#' : href);
/** Uma cor CSS que vai para dentro de style="": sem `;` nem chaves, para não abrir outra regra. */
export const safeColor = (color: string): string => color.replace(/[;{}]/g, '');
