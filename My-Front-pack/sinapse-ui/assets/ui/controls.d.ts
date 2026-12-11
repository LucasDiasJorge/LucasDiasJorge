/** @titulo Controles
 * Botões, escolhas, etiquetas e progresso. */
import { SafeHtml } from '../core.js';
import type { IconName } from '../core.js';
import type { Attrs } from './shared.js';
export interface ButtonProps {
    /** Verbo + objeto: "Salvar", "Adicionar estudo". */
    label: string;
    /** `primary` é a ação principal; `ghost`, a discreta; `danger`, a destrutiva. @padrao 'default' */
    variant?: 'default' | 'primary' | 'ghost' | 'danger';
    /** `sm` para dentro de listas e avisos. @padrao 'md' */
    size?: 'sm' | 'md';
    /** Ícone de linha antes do texto. */
    icon?: IconName;
    /** Com `href` vira link (`<a>`), para quando a ação só navega. */
    href?: string;
    /** `submit` envia o formulário em volta. Ignorado em link. @padrao 'button' */
    type?: 'button' | 'submit';
    /** Desliga o botão. Ignorado em link. @padrao false */
    disabled?: boolean;
    /** Atributos extras, como `id` e `data-*`. */
    attrs?: Attrs;
}
/**
 * Botão de ação com texto.
 * @quando Para executar uma ação. Um único `primary` por área visível.
 * @evite `danger` sem confirmação: combine com `confirmDialog`.
 * @acessibilidade Sem `href` é `<button>`; com `href`, `<a>`. O ícone é decorativo: o nome vem de `label`.
 * @example
 * [
 *   button({ label: 'Salvar', variant: 'primary' }),
 *   button({ label: 'Novo', icon: 'plus' }),
 *   button({ label: 'Ver detalhes', variant: 'ghost', href: '#/detalhes' }),
 *   button({ label: 'Excluir', variant: 'danger' }),
 *   button({ label: 'Salvando…', disabled: true }),
 * ]
 */
export declare function button({ label, variant, size, icon: glyph, href, type, disabled, attrs: extra }: ButtonProps): SafeHtml;
export interface IconButtonProps {
    /** O que o botão faz: vira dica (`title`) e nome para o leitor de tela. */
    label: string;
    /** Ícone de linha do kit. */
    icon: IconName;
    /** Com valor, é um liga/desliga; sem valor, uma ação comum. */
    pressed?: boolean;
    /** Cor do estado ligado. */
    tone?: 'star' | 'done' | 'discard';
    /** Atributos extras, como `id` e `data-*`. */
    attrs?: Attrs;
}
/**
 * Botão quadrado de 28 px, só com ícone.
 * @quando Para ações repetidas em cada item de uma lista.
 * @evite Ícone que só você entende: se precisar explicar, use `button` com texto.
 * @acessibilidade `label` é obrigatório. `pressed` vira `aria-pressed`, então o estado não fica só na cor.
 * @example
 * [
 *   iconButton({ label: 'Importante', icon: 'star', tone: 'star', pressed: true }),
 *   iconButton({ label: 'Marcar como estudado', icon: 'check', tone: 'done', pressed: false }),
 *   iconButton({ label: 'Copiar', icon: 'copy' }),
 * ]
 */
export declare function iconButton({ label, icon: glyph, pressed, tone, attrs: extra }: IconButtonProps): SafeHtml;
export interface ChoiceOption {
    /** Vai em `data-value`, para você ler no clique. */
    value: string;
    /** Texto do botão. */
    label: string;
    /** Contagem ao lado do texto (só em `pills`). */
    count?: number;
}
export interface SegmentedProps {
    /** Nome do grupo para o leitor de tela: "Visualização". */
    label: string;
    /** De 2 a 5 opções curtas. */
    options: readonly ChoiceOption[];
    /** O `value` da opção ligada. */
    value: string;
}
/**
 * Escolhe uma entre poucas formas de ver a mesma coisa.
 * @quando Para alternar a visão: grade ou lista, dia ou semana.
 * @evite Mais de 5 opções (use `field` com `select`) ou filtrar conteúdo (use `pills`).
 * @acessibilidade `role="group"` com nome, e `aria-pressed` em cada botão.
 * @example
 * segmented({
 *   label: 'Visualização',
 *   value: 'grade',
 *   options: [{ value: 'grade', label: 'Grade' }, { value: 'lista', label: 'Lista' }],
 * })
 */
export declare function segmented({ label, options, value }: SegmentedProps): SafeHtml;
export interface PillsProps {
    /** Nome do grupo para o leitor de tela: "Status". */
    label: string;
    /** Os filtros, com contagem opcional. */
    options: readonly ChoiceOption[];
    /** O `value` do filtro ligado. */
    value: string;
}
/**
 * Filtro rápido em pílulas, com a contagem de cada grupo.
 * @quando Para filtrar uma lista por escopo ou status.
 * @evite Trocar de tela: para isso, `tabs`.
 * @acessibilidade `role="group"` com nome, e `aria-pressed` em cada pílula.
 * @example
 * pills({
 *   label: 'Status',
 *   value: 'ativos',
 *   options: [
 *     { value: 'ativos', label: 'Ativos', count: 128 },
 *     { value: 'estudados', label: 'Estudados', count: 77 },
 *   ],
 * })
 */
export declare function pills({ label, options, value }: PillsProps): SafeHtml;
export interface ChipProps {
    /** O texto da etiqueta. */
    label: string;
    /** Cor da categoria, em qualquer formato CSS. Sem cor, fica neutra. */
    color?: string;
    /** Visual de filtro ativo. @padrao false */
    filter?: boolean;
    /** Mostra o × e põe este valor em `data-remove`, para você ler no clique. */
    remove?: string;
}
/**
 * Etiqueta: categoria, assunto ou filtro ativo.
 * @quando Para dizer sobre o que é um item, ou mostrar um filtro que dá para tirar.
 * @evite Mostrar estado (estudado, falhou): isso é `badge`.
 * @acessibilidade O × se anuncia como "Remover" + `label`.
 * @example
 * [
 *   chip({ label: 'Arquitetura', color: '#bf5af2' }),
 *   chip({ label: 'mensageria' }),
 *   chip({ label: 'status: estudando', filter: true, remove: 'status' }),
 * ]
 */
export declare function chip({ label, color, filter, remove }: ChipProps): SafeHtml;
export interface BadgeProps {
    /** O estado por extenso, de preferência com um símbolo: "✓ Estudado". */
    label: string;
    /** Cor do estado. @padrao 'neutral' */
    tone?: 'neutral' | 'doing' | 'done' | 'danger' | 'accent';
}
/**
 * Selo de estado de um item.
 * @quando Para dizer em que pé algo está.
 * @evite Usar como botão ou filtro: o selo não é clicável.
 * @acessibilidade A cor só reforça: o texto precisa bastar sozinho.
 * @example
 * [
 *   badge({ label: '○ A estudar' }),
 *   badge({ label: '◐ Estudando', tone: 'doing' }),
 *   badge({ label: '✓ Estudado', tone: 'done' }),
 *   badge({ label: 'Falhou', tone: 'danger' }),
 * ]
 */
export declare function badge({ label, tone }: BadgeProps): SafeHtml;
export interface ProgressProps {
    /** De 0 a 100; fora disso, é limitado. */
    value: number;
    /** O que está progredindo, para o leitor de tela. @padrao 'Progresso' */
    label?: string;
}
/**
 * Barra de progresso fina.
 * @quando Quando se sabe quanto falta.
 * @evite Espera sem previsão: use `loading`.
 * @acessibilidade `role="progressbar"` com o valor atual.
 * @example
 * progress({ value: 62, label: 'Leitura do livro' })
 */
export declare function progress({ value, label }: ProgressProps): SafeHtml;
export interface LoadingProps {
    /** O que está carregando. @padrao 'Carregando…' */
    label?: string;
}
/**
 * Espera sem previsão de fim.
 * @quando Enquanto os dados não chegam.
 * @evite Deixar sem saída: se falhar, troque por `callout` de erro com o que fazer.
 * @acessibilidade `role="status"`: o texto é anunciado sem tirar o foco.
 * @example
 * loading({ label: 'Buscando estudos…' })
 */
export declare function loading({ label }?: LoadingProps): SafeHtml;
