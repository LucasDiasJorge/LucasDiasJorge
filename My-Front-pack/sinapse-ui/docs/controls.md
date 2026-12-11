<!-- GERADO por scripts/build-docs.ts a partir de src/ui/*.ts: não edite à mão. -->

# Controles

Botões, escolhas, etiquetas e progresso.

Nesta página: [`button`](#button) · [`iconButton`](#iconbutton) · [`segmented`](#segmented) · [`pills`](#pills) · [`chip`](#chip) · [`badge`](#badge) · [`progress`](#progress) · [`loading`](#loading)

## `button`

Botão de ação com texto.

- **Quando usar:** Para executar uma ação. Um único `primary` por área visível.
- **Evite:** `danger` sem confirmação: combine com `confirmDialog`.
- **Acessibilidade:** Sem `href` é `<button>`; com `href`, `<a>`. O ícone é decorativo: o nome vem de `label`.

### Propriedades de `button`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `label` | `string` | sim |  | Verbo + objeto: "Salvar", "Adicionar estudo". |
| `variant` | `'default' \| 'primary' \| 'ghost' \| 'danger'` | não | `'default'` | `primary` é a ação principal; `ghost`, a discreta; `danger`, a destrutiva. |
| `size` | `'sm' \| 'md'` | não | `'md'` | `sm` para dentro de listas e avisos. |
| `icon` | `IconName` | não |  | Ícone de linha antes do texto. |
| `href` | `string` | não |  | Com `href` vira link (`<a>`), para quando a ação só navega. |
| `type` | `'button' \| 'submit'` | não | `'button'` | `submit` envia o formulário em volta. Ignorado em link. |
| `disabled` | `boolean` | não | `false` | Desliga o botão. Ignorado em link. |
| `attrs` | `Attrs` | não |  | Atributos extras, como `id` e `data-*`. |

### Exemplo de `button`

```ts
[
  button({ label: 'Salvar', variant: 'primary' }),
  button({ label: 'Novo', icon: 'plus' }),
  button({ label: 'Ver detalhes', variant: 'ghost', href: '#/detalhes' }),
  button({ label: 'Excluir', variant: 'danger' }),
  button({ label: 'Salvando…', disabled: true }),
]
```

<details><summary>HTML gerado</summary>

```html
<button class="btn btn-primary" type="button">Salvar</button>
<button class="btn" type="button">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg> Novo</button>
<a class="btn btn-ghost" href="#/detalhes">Ver detalhes</a>
<button class="btn btn-danger" type="button">Excluir</button>
<button class="btn" type="button" disabled>Salvando…</button>
```

</details>

## `iconButton`

Botão quadrado de 28 px, só com ícone.

- **Quando usar:** Para ações repetidas em cada item de uma lista.
- **Evite:** Ícone que só você entende: se precisar explicar, use `button` com texto.
- **Acessibilidade:** `label` é obrigatório. `pressed` vira `aria-pressed`, então o estado não fica só na cor.

### Propriedades de `iconButton`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `label` | `string` | sim |  | O que o botão faz: vira dica (`title`) e nome para o leitor de tela. |
| `icon` | `IconName` | sim |  | Ícone de linha do kit. |
| `pressed` | `boolean` | não |  | Com valor, é um liga/desliga; sem valor, uma ação comum. |
| `tone` | `'star' \| 'done' \| 'discard'` | não |  | Cor do estado ligado. |
| `attrs` | `Attrs` | não |  | Atributos extras, como `id` e `data-*`. |

### Exemplo de `iconButton`

```ts
[
  iconButton({ label: 'Importante', icon: 'star', tone: 'star', pressed: true }),
  iconButton({ label: 'Marcar como estudado', icon: 'check', tone: 'done', pressed: false }),
  iconButton({ label: 'Copiar', icon: 'copy' }),
]
```

<details><summary>HTML gerado</summary>

```html
<button class="icon-btn is-star is-on" type="button" title="Importante" aria-label="Importante" aria-pressed="true">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.5 2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.8l6-.8z"/></svg>
</button>
<button class="icon-btn is-done" type="button" title="Marcar como estudado" aria-label="Marcar como estudado" aria-pressed="false">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>
</button>
<button class="icon-btn" type="button" title="Copiar" aria-label="Copiar">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5V6A1.5 1.5 0 0 0 14 4.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/></svg>
</button>
```

</details>

## `segmented`

Escolhe uma entre poucas formas de ver a mesma coisa.

- **Quando usar:** Para alternar a visão: grade ou lista, dia ou semana.
- **Evite:** Mais de 5 opções (use `field` com `select`) ou filtrar conteúdo (use `pills`).
- **Acessibilidade:** `role="group"` com nome, e `aria-pressed` em cada botão.

### Propriedades de `segmented`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `label` | `string` | sim |  | Nome do grupo para o leitor de tela: "Visualização". |
| `options` | `readonly ChoiceOption[]` | sim |  | De 2 a 5 opções curtas. |
| `value` | `string` | sim |  | O `value` da opção ligada. |

**`ChoiceOption`**

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `value` | `string` | sim |  | Vai em `data-value`, para você ler no clique. |
| `label` | `string` | sim |  | Texto do botão. |
| `count` | `number` | não |  | Contagem ao lado do texto (só em `pills`). |

### Exemplo de `segmented`

```ts
segmented({
  label: 'Visualização',
  value: 'grade',
  options: [{ value: 'grade', label: 'Grade' }, { value: 'lista', label: 'Lista' }],
})
```

<details><summary>HTML gerado</summary>

```html
<div class="segmented" role="group" aria-label="Visualização">
  <button type="button" class="is-on" data-value="grade" aria-pressed="true">Grade</button>
  <button type="button" data-value="lista" aria-pressed="false">Lista</button>
</div>
```

</details>

## `pills`

Filtro rápido em pílulas, com a contagem de cada grupo.

- **Quando usar:** Para filtrar uma lista por escopo ou status.
- **Evite:** Trocar de tela: para isso, `tabs`.
- **Acessibilidade:** `role="group"` com nome, e `aria-pressed` em cada pílula.

### Propriedades de `pills`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `label` | `string` | sim |  | Nome do grupo para o leitor de tela: "Status". |
| `options` | `readonly ChoiceOption[]` | sim |  | Os filtros, com contagem opcional. |
| `value` | `string` | sim |  | O `value` do filtro ligado. |

**`ChoiceOption`**

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `value` | `string` | sim |  | Vai em `data-value`, para você ler no clique. |
| `label` | `string` | sim |  | Texto do botão. |
| `count` | `number` | não |  | Contagem ao lado do texto (só em `pills`). |

### Exemplo de `pills`

```ts
pills({
  label: 'Status',
  value: 'ativos',
  options: [
    { value: 'ativos', label: 'Ativos', count: 128 },
    { value: 'estudados', label: 'Estudados', count: 77 },
  ],
})
```

<details><summary>HTML gerado</summary>

```html
<div class="pills" role="group" aria-label="Status">
  <button class="pill is-on" type="button" data-value="ativos" aria-pressed="true">Ativos <em>128</em>
  </button>
  <button class="pill" type="button" data-value="estudados" aria-pressed="false">Estudados <em>77</em>
  </button>
</div>
```

</details>

## `chip`

Etiqueta: categoria, assunto ou filtro ativo.

- **Quando usar:** Para dizer sobre o que é um item, ou mostrar um filtro que dá para tirar.
- **Evite:** Mostrar estado (estudado, falhou): isso é `badge`.
- **Acessibilidade:** O × se anuncia como "Remover" + `label`.

### Propriedades de `chip`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `label` | `string` | sim |  | O texto da etiqueta. |
| `color` | `string` | não |  | Cor da categoria, em qualquer formato CSS. Sem cor, fica neutra. |
| `filter` | `boolean` | não | `false` | Visual de filtro ativo. |
| `remove` | `string` | não |  | Mostra o × e põe este valor em `data-remove`, para você ler no clique. |

### Exemplo de `chip`

```ts
[
  chip({ label: 'Arquitetura', color: '#bf5af2' }),
  chip({ label: 'mensageria' }),
  chip({ label: 'status: estudando', filter: true, remove: 'status' }),
]
```

<details><summary>HTML gerado</summary>

```html
<span class="chip chip-cat" style="--cat:#bf5af2">Arquitetura</span>
<span class="chip">mensageria</span>
<span class="chip chip-filter">status: estudando<button type="button" data-remove="status" title="Remover" aria-label="Remover status: estudando">×</button>
</span>
```

</details>

## `badge`

Selo de estado de um item.

- **Quando usar:** Para dizer em que pé algo está.
- **Evite:** Usar como botão ou filtro: o selo não é clicável.
- **Acessibilidade:** A cor só reforça: o texto precisa bastar sozinho.

### Propriedades de `badge`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `label` | `string` | sim |  | O estado por extenso, de preferência com um símbolo: "✓ Estudado". |
| `tone` | `'neutral' \| 'doing' \| 'done' \| 'danger' \| 'accent'` | não | `'neutral'` | Cor do estado. |

### Exemplo de `badge`

```ts
[
  badge({ label: '○ A estudar' }),
  badge({ label: '◐ Estudando', tone: 'doing' }),
  badge({ label: '✓ Estudado', tone: 'done' }),
  badge({ label: 'Falhou', tone: 'danger' }),
]
```

<details><summary>HTML gerado</summary>

```html
<span class="badge">○ A estudar</span>
<span class="badge badge-doing">◐ Estudando</span>
<span class="badge badge-done">✓ Estudado</span>
<span class="badge badge-danger">Falhou</span>
```

</details>

## `progress`

Barra de progresso fina.

- **Quando usar:** Quando se sabe quanto falta.
- **Evite:** Espera sem previsão: use `loading`.
- **Acessibilidade:** `role="progressbar"` com o valor atual.

### Propriedades de `progress`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `value` | `number` | sim |  | De 0 a 100; fora disso, é limitado. |
| `label` | `string` | não | `'Progresso'` | O que está progredindo, para o leitor de tela. |

### Exemplo de `progress`

```ts
progress({ value: 62, label: 'Leitura do livro' })
```

<details><summary>HTML gerado</summary>

```html
<div class="progress" role="progressbar" aria-label="Leitura do livro" aria-valuemin="0" aria-valuemax="100" aria-valuenow="62">
  <span style="width:62%">
  </span>
</div>
```

</details>

## `loading`

Espera sem previsão de fim.

- **Quando usar:** Enquanto os dados não chegam.
- **Evite:** Deixar sem saída: se falhar, troque por `callout` de erro com o que fazer.
- **Acessibilidade:** `role="status"`: o texto é anunciado sem tirar o foco.

### Propriedades de `loading`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `label` | `string` | não | `'Carregando…'` | O que está carregando. |

### Exemplo de `loading`

```ts
loading({ label: 'Buscando estudos…' })
```

<details><summary>HTML gerado</summary>

```html
<div class="row" role="status">
  <span class="spinner" aria-hidden="true">
  </span>
  <span class="muted small">Buscando estudos…</span>
</div>
```

</details>
