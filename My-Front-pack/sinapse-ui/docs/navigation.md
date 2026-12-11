<!-- GERADO por scripts/build-docs.ts a partir de src/ui/*.ts: não edite à mão. -->

# Navegação

Abas, filtros ativos, seleção em lote e menu.

Nesta página: [`tabs`](#tabs) · [`activeFilters`](#activefilters) · [`bulkBar`](#bulkbar) · [`menu`](#menu)

## `tabs`

Navega entre telas irmãs.

- **Quando usar:** Quando uma seção se divide em 2 a 5 telas.
- **Evite:** Filtrar a mesma lista: use `pills`.
- **Acessibilidade:** É um `<nav>` de links; a tela aberta leva `aria-current="page"`.

### Propriedades de `tabs`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `label` | `string` | sim |  | Nome do grupo para o leitor de tela: "Seções de Estudar". |
| `items` | `readonly TabItem[]` | sim |  | As telas irmãs. |
| `current` | `string` | sim |  | O `href` da tela aberta. |

**`TabItem`**

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `label` | `string` | sim |  | O nome da tela. |
| `href` | `string` | sim |  | O endereço da tela. |

### Exemplo de `tabs`

```ts
tabs({ label: 'Seções de Estudar', current: '#/estudar', items: [{ label: 'Início', href: '#/estudar' }, { label: 'Curso', href: '#/curso' }] })
```

<details><summary>HTML gerado</summary>

```html
<nav class="st-tabs" aria-label="Seções de Estudar">
  <a href="#/estudar" class="is-on" aria-current="page">Início</a>
  <a href="#/curso">Curso</a>
</nav>
```

</details>

## `activeFilters`

Mostra por que a lista está curta, e deixa tirar cada filtro.

- **Quando usar:** Logo acima de uma lista filtrada.
- **Evite:** Esconder filtros ligados atrás de um painel fechado.
- **Acessibilidade:** Cada × diz qual filtro remove. "Limpar filtros" tem `data-clear-filters` para você ligar o clique.

### Propriedades de `activeFilters`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `filters` | `readonly ActiveFilter[]` | sim |  | Os filtros ligados; sem nenhum, não desenha nada. |

**`ActiveFilter`**

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `id` | `string` | sim |  | Vai em `data-remove` no ×. |
| `label` | `string` | sim |  | O filtro por extenso. |

### Exemplo de `activeFilters`

```ts
activeFilters({ filters: [{ id: 'area', label: 'Arquitetura' }, { id: 'importante', label: 'Só importantes' }] })
```

<details><summary>HTML gerado</summary>

```html
<div class="active-filters">
  <span class="small muted">Filtrando por:</span>
  <span class="chip chip-filter">Arquitetura<button type="button" data-remove="area" title="Remover" aria-label="Remover Arquitetura">×</button>
  </span>
  <span class="chip chip-filter">Só importantes<button type="button" data-remove="importante" title="Remover" aria-label="Remover Só importantes">×</button>
  </span>
  <button class="btn btn-ghost btn-sm" type="button" data-clear-filters>Limpar filtros</button>
</div>
```

</details>

## `bulkBar`

Ações para os itens selecionados.

- **Quando usar:** Acima da lista, enquanto houver seleção.
- **Evite:** Deixar sem "Cancelar": a pessoa precisa conseguir limpar a seleção.
- **Acessibilidade:** É uma região com nome, fácil de achar pelo leitor de tela.

### Propriedades de `bulkBar`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `count` | `number` | sim |  | Quantos itens estão selecionados. |
| `actions` | `Content` | sim |  | Os botões que valem para todos os selecionados. |

### Exemplo de `bulkBar`

```ts
bulkBar({ count: 3, actions: [
  button({ label: 'Descartar', variant: 'danger', size: 'sm' }),
  button({ label: 'Cancelar', variant: 'ghost', size: 'sm' }),
] })
```

<details><summary>HTML gerado</summary>

```html
<div class="bulk-bar" role="region" aria-label="Seleção em lote">
  <b>3 selecionados</b>
  <span class="spacer">
  </span>
  <button class="btn btn-danger btn-sm" type="button">Descartar</button>
  <button class="btn btn-ghost btn-sm" type="button">Cancelar</button>
</div>
```

</details>

## `menu`

Menu suspenso de ações secundárias.

- **Quando usar:** Para juntar ações que não merecem um botão à vista.
- **Evite:** Esconder a ação principal, ou um menu de um item só.
- **Acessibilidade:** Usa `<details>`: abre com Enter ou Espaço, sem JavaScript. Não fecha sozinho ao clicar fora.

### Propriedades de `menu`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `label` | `string` | sim |  | O texto do botão que abre. |
| `items` | `readonly MenuItem[]` | sim |  | Os itens; deixe os destrutivos por último. |

**`MenuItem`**

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `label` | `string` | sim |  | Verbo + objeto. |
| `href` | `string` | não |  | Com `href` é link; sem, é botão. |
| `danger` | `boolean` | não | `false` | Ação destrutiva: fica em vermelho, depois de uma linha. |
| `attrs` | `Attrs` | não |  | Atributos extras, como `data-*`, para achar o item no clique. |

### Exemplo de `menu`

```ts
menu({ label: 'Mais ações ▾', items: [
  { label: 'Abrir o original', href: '#/estudo/1' },
  { label: 'Gerar resumo' },
  { label: 'Excluir', danger: true },
] })
```

<details><summary>HTML gerado</summary>

```html
<details class="menu">
  <summary class="btn">Mais ações ▾</summary>
  <div class="menu-list">
    <a class="menu-item" href="#/estudo/1">Abrir o original</a>
    <button type="button" class="menu-item">Gerar resumo</button>
    <div class="menu-sep">
    </div>
    <button type="button" class="menu-item is-danger">Excluir</button>
  </div>
</details>
```

</details>
