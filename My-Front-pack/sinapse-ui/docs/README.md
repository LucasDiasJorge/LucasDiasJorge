<!-- GERADO por scripts/build-docs.ts a partir de src/ui/*.ts: não edite à mão. -->

# Componentes em TypeScript

Cada componente é uma função: recebe um objeto tipado e devolve HTML seguro, com todo texto escapado.

```ts
import { button, panel } from './sinapse/ui/index.js';

view.innerHTML = String(
  panel({ title: 'Conta', content: button({ label: 'Salvar', variant: 'primary', attrs: { id: 'salvar' } }) }),
);
document.querySelector('#salvar')?.addEventListener('click', salvar);
```

Três regras valem para todos:

1. **Texto é escapado.** Para compor, passe outro componente ou o template `html`. Use `raw()` só com marcação sua, nunca com dados.
2. **Eventos ficam fora.** Marque o elemento com `attrs: { id }` ou `data-*` e ligue com `addEventListener`. `attrs` recusa `onclick` e parecidos.
3. **Links perigosos viram `#`.** `href` com `javascript:` ou `data:` não passa.

## [Página](page.md)

A moldura de toda tela: largura, cabeçalho e painéis.

| Componente | Para quê |
|---|---|
| [`page`](page.md#page) | Centraliza o conteúdo e limita a largura para a linha não ficar longa demais. |
| [`pageHead`](page.md#pagehead) | Título da tela, uma linha de contexto e as ações principais. |
| [`panel`](page.md#panel) | Caixa que agrupa um assunto, um tom acima do fundo. |

## [Controles](controls.md)

Botões, escolhas, etiquetas e progresso.

| Componente | Para quê |
|---|---|
| [`button`](controls.md#button) | Botão de ação com texto. |
| [`iconButton`](controls.md#iconbutton) | Botão quadrado de 28 px, só com ícone. |
| [`segmented`](controls.md#segmented) | Escolhe uma entre poucas formas de ver a mesma coisa. |
| [`pills`](controls.md#pills) | Filtro rápido em pílulas, com a contagem de cada grupo. |
| [`chip`](controls.md#chip) | Etiqueta: categoria, assunto ou filtro ativo. |
| [`badge`](controls.md#badge) | Selo de estado de um item. |
| [`progress`](controls.md#progress) | Barra de progresso fina. |
| [`loading`](controls.md#loading) | Espera sem previsão de fim. |

## [Formulários](forms.md)

Campos com rótulo, ajuda e caixas de seleção.

| Componente | Para quê |
|---|---|
| [`field`](forms.md#field) | Campo de formulário completo: rótulo, controle e ajuda. |
| [`fieldGrid`](forms.md#fieldgrid) | Põe campos curtos lado a lado, em colunas que quebram sozinhas. |
| [`check`](forms.md#check) | Caixa de seleção ou opção única, com o texto clicável. |

## [Dados e avisos](data.md)

Destaque, indicadores, gráfico, tabela e avisos em linha.

| Componente | Para quê |
|---|---|
| [`hero`](data.md#hero) | O destaque do painel: a única coisa a fazer agora. |
| [`kpis`](data.md#kpis) | Indicadores com valor grande e tendência. |
| [`weekChart`](data.md#weekchart) | Barras dos sete dias da semana. |
| [`dataList`](data.md#datalist) | Pares de rótulo e valor. |
| [`callout`](data.md#callout) | Aviso que fica na página. |
| [`table`](data.md#table) | Tabela com colunas tipadas; sem linhas, vira o estado vazio. |

## [Listas](lists.md)

Cartões, linhas compactas e o estado vazio.

| Componente | Para quê |
|---|---|
| [`card`](lists.md#card) | Cartão de um item navegável. |
| [`cards`](lists.md#cards) | Grade (ou lista) de cartões. |
| [`miniList`](lists.md#minilist) | Lista compacta, uma linha por item. |
| [`emptyState`](lists.md#emptystate) | O que mostrar quando não há nada. |

## [Navegação](navigation.md)

Abas, filtros ativos, seleção em lote e menu.

| Componente | Para quê |
|---|---|
| [`tabs`](navigation.md#tabs) | Navega entre telas irmãs. |
| [`activeFilters`](navigation.md#activefilters) | Mostra por que a lista está curta, e deixa tirar cada filtro. |
| [`bulkBar`](navigation.md#bulkbar) | Ações para os itens selecionados. |
| [`menu`](navigation.md#menu) | Menu suspenso de ações secundárias. |

## O que não é função tipada

Diálogo, aviso (toast), paleta Ctrl+K, roteador e tema estão em `assets/sinapse.js`. As peças de curso, trilha e comparação existem só como exemplo de HTML em `components/`. O catálogo completo está em [reference/components.md](../reference/components.md).
