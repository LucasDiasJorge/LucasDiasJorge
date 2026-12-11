/** @titulo Dados e avisos
 * Destaque, indicadores, gráfico, tabela e avisos em linha. */
import { SafeHtml } from '../core.js';
import type { Content } from './shared.js';
export interface HeroProps {
    /** Linha pequena em cima: por que isto está em destaque. */
    kicker: string;
    /** O título, em até duas linhas. */
    title: string;
    /** Detalhe apagado: área, tempo que falta. */
    meta?: string;
    /** Para onde o destaque leva; ele inteiro é o link. */
    href: string;
    /** Progresso de 0 a 100. */
    progress?: number;
}
/**
 * O destaque do painel: a única coisa a fazer agora.
 * @quando No topo do painel, para o "continue de onde parou".
 * @evite Mais de um por tela: dois destaques não destacam nada.
 * @acessibilidade É um link só; não ponha botões dentro.
 * @example
 * hero({ kicker: 'Continue de onde parou', title: 'Capítulo 5: Replicação', meta: 'Arquitetura · 48 min restantes', href: '#/estudo/1', progress: 62 })
 */
export declare function hero({ kicker, title, meta, href, progress: value }: HeroProps): SafeHtml;
export interface KpiItem {
    /** O que o número mede. */
    label: string;
    /** O número já formatado: "6 h 20 min". */
    value: string | number;
    /** A comparação ou a meta: "↑ 4 a mais". */
    note?: string;
    /** Tendência, que colore a nota: verde para `up`, laranja para `down`. */
    trend?: 'up' | 'down';
}
export interface KpisProps {
    /** De 2 a 4 indicadores. */
    items: readonly KpiItem[];
}
/**
 * Indicadores com valor grande e tendência.
 * @quando Para números que sobem e descem, comparados com um período ou meta.
 * @evite Vermelho para queda: perder ritmo é aviso, não erro.
 * @acessibilidade Escreva a direção na nota ("↓ 2 a menos"), para não depender da cor.
 * @example
 * kpis({ items: [
 *   { label: 'Concluídos', value: 12, note: '↑ 4 a mais', trend: 'up' },
 *   { label: 'Tempo de foco', value: '6 h 20 min', note: 'meta: 8 h' },
 *   { label: 'Dias com commit', value: '3 / 7', note: '↓ 2 a menos', trend: 'down' },
 * ] })
 */
export declare function kpis({ items }: KpisProps): SafeHtml;
export interface WeekDay {
    /** Nome curto do dia: "seg". */
    label: string;
    /** O valor do dia, na mesma unidade de `max`. */
    value: number;
    /** Destaca o dia de hoje. @padrao false */
    today?: boolean;
}
export interface WeekChartProps {
    /** O que o gráfico mostra, para o leitor de tela. */
    label: string;
    /** Os 7 dias, em ordem. */
    days: readonly WeekDay[];
    /** O topo da escala. @padrao o maior valor dos dias */
    max?: number;
}
/**
 * Barras dos sete dias da semana.
 * @quando Para comparar a mesma medida ao longo de uma semana.
 * @evite Outro número de colunas (a grade é fixa em 7) ou séries de cores diferentes.
 * @acessibilidade É uma imagem (`role="img"`) cujo nome traz o assunto e o valor de cada dia.
 * @example
 * weekChart({ label: 'Minutos de foco', days: [
 *   { label: 'seg', value: 45 }, { label: 'ter', value: 80 }, { label: 'qua', value: 30 }, { label: 'qui', value: 95 },
 *   { label: 'sex', value: 60 }, { label: 'sáb', value: 15 }, { label: 'dom', value: 50, today: true },
 * ] })
 */
export declare function weekChart({ label, days, max }: WeekChartProps): SafeHtml;
export interface DataListItem {
    /** O rótulo, à esquerda. */
    label: string;
    /** O valor, à direita. */
    value: Content;
}
export interface DataListProps {
    /** Os pares, na ordem de leitura. */
    items: readonly DataListItem[];
}
/**
 * Pares de rótulo e valor.
 * @quando Para detalhes de uma coisa só: pasta, branch, última sincronização.
 * @evite Comparar várias coisas: use `table`.
 * @acessibilidade Usa `<dl>`, que o leitor de tela anuncia como pares.
 * @example
 * dataList({ items: [{ label: 'Branch', value: 'main' }, { label: 'Última sincronização', value: 'há 12 minutos' }] })
 */
export declare function dataList({ items }: DataListProps): SafeHtml;
export interface CalloutProps {
    /** A mensagem: o que houve e, se for erro, o que fazer. */
    content: Content;
    /** `warn` pede atenção, `info` dá uma dica, `ok` confirma, `danger` é erro. @padrao 'warn' */
    tone?: 'warn' | 'info' | 'ok' | 'danger';
}
/**
 * Aviso que fica na página.
 * @quando Para algo que a pessoa precisa saber enquanto está na tela.
 * @evite Confirmar uma ação que acabou de acontecer: use `toast`.
 * @acessibilidade `danger` leva `role="alert"`, para ser anunciado ao aparecer.
 * @example
 * [
 *   callout({ content: [html`<b>Atenção.</b>`, ' 7 estudos estão há mais de 30 dias sem abrir.'] }),
 *   callout({ tone: 'danger', content: 'Não deu para sincronizar: o Git recusou o push.' }),
 * ]
 */
export declare function callout({ content, tone }: CalloutProps): SafeHtml;
export interface TableColumn<T> {
    /** O cabeçalho da coluna. */
    header: string;
    /** O que mostrar na célula, a partir da linha. */
    cell: (row: T) => Content;
    /** Número: alinha à direita, em algarismos tabulares. @padrao false */
    numeric?: boolean;
}
export interface TableProps<T> {
    /** O assunto da tabela, para o leitor de tela. */
    label: string;
    /** As colunas, da esquerda para a direita. */
    columns: readonly TableColumn<T>[];
    /** As linhas; o tipo delas chega a `cell`. */
    rows: readonly T[];
    /** Título do estado vazio. @padrao 'Nada por aqui ainda' */
    emptyTitle?: string;
}
/**
 * Tabela com colunas tipadas; sem linhas, vira o estado vazio.
 * @quando Para comparar vários itens pelos mesmos campos.
 * @evite Passar de 15 linhas sem busca ou ordenação.
 * @acessibilidade Cabeçalhos com `scope="col"` e nome na tabela. Em tela estreita, rola de lado.
 * @example
 * table({
 *   label: 'Projetos',
 *   rows: [{ nome: 'sinapse', nota: 78 }, { nome: 'taxtoolkit', nota: 86 }],
 *   columns: [
 *     { header: 'Projeto', cell: (p) => p.nome },
 *     { header: 'Nota', cell: (p) => p.nota, numeric: true },
 *   ],
 * })
 */
export declare function table<T>({ label, columns, rows, emptyTitle }: TableProps<T>): SafeHtml;
