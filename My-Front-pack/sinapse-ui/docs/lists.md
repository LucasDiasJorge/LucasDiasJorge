<!-- GERADO por scripts/build-docs.ts a partir de src/ui/*.ts: não edite à mão. -->

# Listas

Cartões, linhas compactas e o estado vazio.

Nesta página: [`card`](#card) · [`cards`](#cards) · [`miniList`](#minilist) · [`emptyState`](#emptystate)

## `card`

Cartão de um item navegável.

- **Quando usar:** Para itens com título, categoria e estado, em grade.
- **Evite:** Listas densas, com dezenas de itens: use `miniList`.
- **Acessibilidade:** É um `<article>`; as ações continuam alcançáveis pelo teclado mesmo quando discretas.

### Propriedades de `card`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `title` | `string` | sim |  | O título, em até duas linhas. |
| `href` | `string` | sim |  | Para onde o título leva. |
| `color` | `string` | não |  | Cor da área, na faixa à esquerda, em qualquer formato CSS. |
| `top` | `Content` | não |  | Etiquetas e selos em cima do título. |
| `meta` | `string` | não |  | Linha apagada: autor, duração, data. |
| `chips` | `Content` | não |  | Assuntos (`chip`) embaixo do texto. |
| `progress` | `number` | não |  | Progresso de 0 a 100. |
| `actions` | `Content` | não |  | Botões (`iconButton`), discretos até passar o mouse ou focar. |
| `state` | `'done' \| 'selected' \| 'discarded'` | não |  | Estado do cartão: concluído, selecionado ou descartado. |

### Exemplo de `card`

```ts
cards({ items: [
  card({
    title: 'Designing Data-Intensive Applications', href: '#/estudo/1', meta: 'Martin Kleppmann · 8 h', color: '#bf5af2', progress: 62,
    top: [chip({ label: 'Arquitetura', color: '#bf5af2' }), badge({ label: '◐ Estudando', tone: 'doing' })],
    actions: iconButton({ label: 'Importante', icon: 'star', tone: 'star', pressed: true }),
  }),
  card({ title: 'TDD na prática', href: '#/estudo/2', meta: 'Maurício Aniche · 42 min', state: 'done', top: badge({ label: '✓ Estudado', tone: 'done' }) }),
] })
```

<details><summary>HTML gerado</summary>

```html
<div class="cards">
  <article class="card" style="--cat:#bf5af2">
    <div class="card-body">
      <div class="card-top">
        <span class="chip chip-cat" style="--cat:#bf5af2">Arquitetura</span>
        <span class="badge badge-doing">◐ Estudando</span>
      </div>
      <a class="card-title" href="#/estudo/1">Designing Data-Intensive Applications</a>
      <div class="card-meta">Martin Kleppmann · 8 h</div>
      <div class="progress" role="progressbar" aria-label="Designing Data-Intensive Applications" aria-valuemin="0" aria-valuemax="100" aria-valuenow="62">
        <span style="width:62%">
        </span>
      </div>
    </div>
    <div class="card-actions">
      <button class="icon-btn is-star is-on" type="button" title="Importante" aria-label="Importante" aria-pressed="true">
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.5 2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.8l6-.8z"/></svg>
      </button>
    </div>
  </article>
  <article class="card is-done">
    <div class="card-body">
      <div class="card-top">
        <span class="badge badge-done">✓ Estudado</span>
      </div>
      <a class="card-title" href="#/estudo/2">TDD na prática</a>
      <div class="card-meta">Maurício Aniche · 42 min</div>
    </div>
  </article>
</div>
```

</details>

## `cards`

Grade (ou lista) de cartões.

- **Quando usar:** Em volta de um ou mais `card`.
- **Evite:** Deixar vazia: sem itens, mostre `emptyState`.
- **Acessibilidade:** A ordem de leitura é a mesma em grade e em lista.

### Propriedades de `cards`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `items` | `Content` | sim |  | Os `card`. |
| `layout` | `'grid' \| 'list'` | não | `'grid'` | Grade de colunas ou um por linha. |

### Exemplo de `cards`

```ts
cards({ layout: 'list', items: [
  card({ title: 'Kafka em 10 minutos', href: '#/1', meta: 'Vídeo · 10 min' }),
  card({ title: 'O que é um índice', href: '#/2', meta: 'Artigo · 6 min' }),
] })
```

<details><summary>HTML gerado</summary>

```html
<div class="cards cards-list">
  <article class="card">
    <div class="card-body">
      <a class="card-title" href="#/1">Kafka em 10 minutos</a>
      <div class="card-meta">Vídeo · 10 min</div>
    </div>
  </article>
  <article class="card">
    <div class="card-body">
      <a class="card-title" href="#/2">O que é um índice</a>
      <div class="card-meta">Artigo · 6 min</div>
    </div>
  </article>
</div>
```

</details>

## `miniList`

Lista compacta, uma linha por item.

- **Quando usar:** Para listas densas, como "Para hoje", normalmente dentro de um `panel`.
- **Evite:** Textos longos: título e detalhe cortam em uma linha.
- **Acessibilidade:** O emoji é decorativo: escreva o tipo em `meta`.

### Propriedades de `miniList`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `items` | `readonly MiniItem[]` | sim |  | As linhas. |

**`MiniItem`**

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `icon` | `string` | sim |  | Emoji do tipo: 📄 artigo, 🎥 vídeo. |
| `title` | `string` | sim |  | O título, em uma linha. |
| `href` | `string` | sim |  | Para onde a linha leva; ela inteira é clicável. |
| `meta` | `string` | não |  | Detalhe apagado embaixo do título. |
| `actions` | `Content` | não |  | Botões (`iconButton`) à direita. |

### Exemplo de `miniList`

```ts
miniList({ items: [
  { icon: '📄', title: 'Event sourcing sem dor de cabeça', href: '#/estudo/3', meta: 'Artigo · 12 min', actions: iconButton({ label: 'Marcar como estudado', icon: 'check' }) },
  { icon: '🎥', title: 'Kafka em 10 minutos', href: '#/estudo/4', meta: 'Vídeo · 10 min' },
] })
```

<details><summary>HTML gerado</summary>

```html
<div class="mini-list">
  <div class="mini">
    <span class="mini-type" aria-hidden="true">📄</span>
    <div class="grow">
      <a class="mini-title" href="#/estudo/3">Event sourcing sem dor de cabeça</a>
      <div class="mini-meta">Artigo · 12 min</div>
    </div>
    <div class="mini-actions">
      <button class="icon-btn" type="button" title="Marcar como estudado" aria-label="Marcar como estudado">
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>
      </button>
    </div>
  </div>
  <div class="mini">
    <span class="mini-type" aria-hidden="true">🎥</span>
    <div class="grow">
      <a class="mini-title" href="#/estudo/4">Kafka em 10 minutos</a>
      <div class="mini-meta">Vídeo · 10 min</div>
    </div>
  </div>
</div>
```

</details>

## `emptyState`

O que mostrar quando não há nada.

- **Quando usar:** Em toda lista, tabela ou busca sem resultado.
- **Evite:** Só "Nenhum resultado": diga como sair dali.
- **Acessibilidade:** O emoji é decorativo; o título é um `<h3>`.

### Propriedades de `emptyState`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `title` | `string` | sim |  | O que falta, em poucas palavras. |
| `icon` | `string` | não | `'📭'` | Emoji grande em cima. |
| `text` | `string` | não |  | Uma frase explicando o que fazer. |
| `action` | `Content` | não |  | O botão que resolve. |

### Exemplo de `emptyState`

```ts
emptyState({
  title: 'Nenhum estudo por aqui ainda',
  text: 'Cole um link ou solte um PDF.',
  action: button({ label: 'Adicionar estudo', variant: 'primary' }),
})
```

<details><summary>HTML gerado</summary>

```html
<div class="empty">
  <div class="empty-icon" aria-hidden="true">📭</div>
  <h3>Nenhum estudo por aqui ainda</h3>
  <p class="muted">Cole um link ou solte um PDF.</p>
  <div class="row row-wrap center">
    <button class="btn btn-primary" type="button">Adicionar estudo</button>
  </div>
</div>
```

</details>
