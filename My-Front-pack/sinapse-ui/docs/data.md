<!-- GERADO por scripts/build-docs.ts a partir de src/ui/*.ts: não edite à mão. -->

# Dados e avisos

Destaque, indicadores, gráfico, tabela e avisos em linha.

Nesta página: [`hero`](#hero) · [`kpis`](#kpis) · [`weekChart`](#weekchart) · [`dataList`](#datalist) · [`callout`](#callout) · [`table`](#table)

## `hero`

O destaque do painel: a única coisa a fazer agora.

- **Quando usar:** No topo do painel, para o "continue de onde parou".
- **Evite:** Mais de um por tela: dois destaques não destacam nada.
- **Acessibilidade:** É um link só; não ponha botões dentro.

### Propriedades de `hero`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `kicker` | `string` | sim |  | Linha pequena em cima: por que isto está em destaque. |
| `title` | `string` | sim |  | O título, em até duas linhas. |
| `meta` | `string` | não |  | Detalhe apagado: área, tempo que falta. |
| `href` | `string` | sim |  | Para onde o destaque leva; ele inteiro é o link. |
| `progress` | `number` | não |  | Progresso de 0 a 100. |

### Exemplo de `hero`

```ts
hero({ kicker: 'Continue de onde parou', title: 'Capítulo 5: Replicação', meta: 'Arquitetura · 48 min restantes', href: '#/estudo/1', progress: 62 })
```

<details><summary>HTML gerado</summary>

```html
<a class="hero no-media" href="#/estudo/1" style="color:inherit;text-decoration:none">
  <span class="hero-body">
    <span class="hero-kicker">Continue de onde parou</span>
    <span class="hero-title">Capítulo 5: Replicação</span>
    <span class="small muted">Arquitetura · 48 min restantes</span>
    <div class="progress" role="progressbar" aria-label="Capítulo 5: Replicação" aria-valuemin="0" aria-valuemax="100" aria-valuenow="62">
      <span style="width:62%">
      </span>
    </div>
  </span>
</a>
```

</details>

## `kpis`

Indicadores com valor grande e tendência.

- **Quando usar:** Para números que sobem e descem, comparados com um período ou meta.
- **Evite:** Vermelho para queda: perder ritmo é aviso, não erro.
- **Acessibilidade:** Escreva a direção na nota ("↓ 2 a menos"), para não depender da cor.

### Propriedades de `kpis`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `items` | `readonly KpiItem[]` | sim |  | De 2 a 4 indicadores. |

**`KpiItem`**

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `label` | `string` | sim |  | O que o número mede. |
| `value` | `string \| number` | sim |  | O número já formatado: "6 h 20 min". |
| `note` | `string` | não |  | A comparação ou a meta: "↑ 4 a mais". |
| `trend` | `'up' \| 'down'` | não |  | Tendência, que colore a nota: verde para `up`, laranja para `down`. |

### Exemplo de `kpis`

```ts
kpis({ items: [
  { label: 'Concluídos', value: 12, note: '↑ 4 a mais', trend: 'up' },
  { label: 'Tempo de foco', value: '6 h 20 min', note: 'meta: 8 h' },
  { label: 'Dias com commit', value: '3 / 7', note: '↓ 2 a menos', trend: 'down' },
] })
```

<details><summary>HTML gerado</summary>

```html
<div class="wk-kpis">
  <div class="wk-kpi is-up">
    <span class="wk-kpi-label">Concluídos</span>
    <span class="wk-kpi-value">12</span>
    <span class="wk-kpi-sub">↑ 4 a mais</span>
  </div>
  <div class="wk-kpi">
    <span class="wk-kpi-label">Tempo de foco</span>
    <span class="wk-kpi-value">6 h 20 min</span>
    <span class="wk-kpi-sub">meta: 8 h</span>
  </div>
  <div class="wk-kpi is-down">
    <span class="wk-kpi-label">Dias com commit</span>
    <span class="wk-kpi-value">3 / 7</span>
    <span class="wk-kpi-sub">↓ 2 a menos</span>
  </div>
</div>
```

</details>

## `weekChart`

Barras dos sete dias da semana.

- **Quando usar:** Para comparar a mesma medida ao longo de uma semana.
- **Evite:** Outro número de colunas (a grade é fixa em 7) ou séries de cores diferentes.
- **Acessibilidade:** É uma imagem (`role="img"`) cujo nome traz o assunto e o valor de cada dia.

### Propriedades de `weekChart`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `label` | `string` | sim |  | O que o gráfico mostra, para o leitor de tela. |
| `days` | `readonly WeekDay[]` | sim |  | Os 7 dias, em ordem. |
| `max` | `number` | não | o maior valor dos dias | O topo da escala. |

**`WeekDay`**

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `label` | `string` | sim |  | Nome curto do dia: "seg". |
| `value` | `number` | sim |  | O valor do dia, na mesma unidade de `max`. |
| `today` | `boolean` | não | `false` | Destaca o dia de hoje. |

### Exemplo de `weekChart`

```ts
weekChart({ label: 'Minutos de foco', days: [
  { label: 'seg', value: 45 }, { label: 'ter', value: 80 }, { label: 'qua', value: 30 }, { label: 'qui', value: 95 },
  { label: 'sex', value: 60 }, { label: 'sáb', value: 15 }, { label: 'dom', value: 50, today: true },
] })
```

<details><summary>HTML gerado</summary>

```html
<div class="wk-chart" role="img" aria-label="Minutos de foco: seg 45, ter 80, qua 30, qui 95, sex 60, sáb 15, dom 50">
  <div class="wk-day">
    <div class="wk-bar">
      <i style="height:47%">
      </i>
    </div>
    <span class="wk-day-name">seg</span>
  </div>
  <div class="wk-day">
    <div class="wk-bar">
      <i style="height:84%">
      </i>
    </div>
    <span class="wk-day-name">ter</span>
  </div>
  <div class="wk-day">
    <div class="wk-bar">
      <i style="height:32%">
      </i>
    </div>
    <span class="wk-day-name">qua</span>
  </div>
  <div class="wk-day">
    <div class="wk-bar">
      <i style="height:100%">
      </i>
    </div>
    <span class="wk-day-name">qui</span>
  </div>
  <div class="wk-day">
    <div class="wk-bar">
      <i style="height:63%">
      </i>
    </div>
    <span class="wk-day-name">sex</span>
  </div>
  <div class="wk-day">
    <div class="wk-bar">
      <i style="height:16%">
      </i>
    </div>
    <span class="wk-day-name">sáb</span>
  </div>
  <div class="wk-day is-today">
    <div class="wk-bar">
      <i style="height:53%">
      </i>
    </div>
    <span class="wk-day-name">dom</span>
  </div>
</div>
```

</details>

## `dataList`

Pares de rótulo e valor.

- **Quando usar:** Para detalhes de uma coisa só: pasta, branch, última sincronização.
- **Evite:** Comparar várias coisas: use `table`.
- **Acessibilidade:** Usa `<dl>`, que o leitor de tela anuncia como pares.

### Propriedades de `dataList`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `items` | `readonly DataListItem[]` | sim |  | Os pares, na ordem de leitura. |

**`DataListItem`**

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `label` | `string` | sim |  | O rótulo, à esquerda. |
| `value` | `Content` | sim |  | O valor, à direita. |

### Exemplo de `dataList`

```ts
dataList({ items: [{ label: 'Branch', value: 'main' }, { label: 'Última sincronização', value: 'há 12 minutos' }] })
```

<details><summary>HTML gerado</summary>

```html
<dl class="ws-status">
  <dt>Branch</dt>
  <dd>main</dd>
  <dt>Última sincronização</dt>
  <dd>há 12 minutos</dd>
</dl>
```

</details>

## `callout`

Aviso que fica na página.

- **Quando usar:** Para algo que a pessoa precisa saber enquanto está na tela.
- **Evite:** Confirmar uma ação que acabou de acontecer: use `toast`.
- **Acessibilidade:** `danger` leva `role="alert"`, para ser anunciado ao aparecer.

### Propriedades de `callout`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `content` | `Content` | sim |  | A mensagem: o que houve e, se for erro, o que fazer. |
| `tone` | `'warn' \| 'info' \| 'ok' \| 'danger'` | não | `'warn'` | `warn` pede atenção, `info` dá uma dica, `ok` confirma, `danger` é erro. |

### Exemplo de `callout`

```ts
[
  callout({ content: [html`<b>Atenção.</b>`, ' 7 estudos estão há mais de 30 dias sem abrir.'] }),
  callout({ tone: 'danger', content: 'Não deu para sincronizar: o Git recusou o push.' }),
]
```

<details><summary>HTML gerado</summary>

```html
<div class="callout">
  <b>Atenção.</b> 7 estudos estão há mais de 30 dias sem abrir.</div>
<div class="callout callout-danger" role="alert">Não deu para sincronizar: o Git recusou o push.</div>
```

</details>

## `table`

Tabela com colunas tipadas; sem linhas, vira o estado vazio.

- **Quando usar:** Para comparar vários itens pelos mesmos campos.
- **Evite:** Passar de 15 linhas sem busca ou ordenação.
- **Acessibilidade:** Cabeçalhos com `scope="col"` e nome na tabela. Em tela estreita, rola de lado.

### Propriedades de `table`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `label` | `string` | sim |  | O assunto da tabela, para o leitor de tela. |
| `columns` | `readonly TableColumn<T>[]` | sim |  | As colunas, da esquerda para a direita. |
| `rows` | `readonly T[]` | sim |  | As linhas; o tipo delas chega a `cell`. |
| `emptyTitle` | `string` | não | `'Nada por aqui ainda'` | Título do estado vazio. |

**`TableColumn`**

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `header` | `string` | sim |  | O cabeçalho da coluna. |
| `cell` | `(row: T) => Content` | sim |  | O que mostrar na célula, a partir da linha. |
| `numeric` | `boolean` | não | `false` | Número: alinha à direita, em algarismos tabulares. |

### Exemplo de `table`

```ts
table({
  label: 'Projetos',
  rows: [{ nome: 'sinapse', nota: 78 }, { nome: 'taxtoolkit', nota: 86 }],
  columns: [
    { header: 'Projeto', cell: (p) => p.nome },
    { header: 'Nota', cell: (p) => p.nota, numeric: true },
  ],
})
```

<details><summary>HTML gerado</summary>

```html
<div class="table-wrap">
  <table class="table" aria-label="Projetos">
    <thead>
      <tr>
        <th scope="col">Projeto</th>
        <th scope="col" class="num">Nota</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>sinapse</td>
        <td class="num">78</td>
      </tr>
      <tr>
        <td>taxtoolkit</td>
        <td class="num">86</td>
      </tr>
    </tbody>
  </table>
</div>
```

</details>
