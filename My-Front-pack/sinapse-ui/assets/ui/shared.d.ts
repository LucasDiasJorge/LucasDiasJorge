import { SafeHtml } from '../core.js';
/** Conteúdo de um componente: texto (sempre escapado), HTML já seguro (html`` ou outro componente) ou uma lista dos dois. */
export type Content = string | number | SafeHtml | null | undefined | false | readonly Content[];
/** Atributos HTML extras. `true` escreve só o nome; `false`, `null` e `undefined` omitem o atributo. */
export type Attrs = Record<string, string | number | boolean | null | undefined>;
/** Monta ` nome="valor"` com o valor escapado. Recusa `on*` e nomes inválidos: eventos se ligam com addEventListener. */
export declare function attrs(values?: Attrs): SafeHtml;
/** Junta classes, pulando as vazias. */
export declare const cx: (...names: (string | false | null | undefined)[]) => string;
/** Limita a 0–100, para larguras e alturas em %. */
export declare const percent: (value: number) => number;
/** Deixa passar links comuns e troca por `#` os que executam código (javascript:, data:, vbscript:). */
export declare const safeHref: (href: string) => string;
/** Uma cor CSS que vai para dentro de style="": sem `;` nem chaves, para não abrir outra regra. */
export declare const safeColor: (color: string) => string;
