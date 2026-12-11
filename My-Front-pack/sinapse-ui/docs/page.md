<!-- GERADO por scripts/build-docs.ts a partir de src/ui/*.ts: não edite à mão. -->

# Página

A moldura de toda tela: largura, cabeçalho e painéis.

Nesta página: [`page`](#page) · [`pageHead`](#pagehead) · [`panel`](#panel)

## `page`

Centraliza o conteúdo e limita a largura para a linha não ficar longa demais.

- **Quando usar:** Em toda tela, como único filho de `<main class="view">`.
- **Evite:** Pôr uma página dentro de outra.
- **Acessibilidade:** Não cria landmark: o `<main>` é da casca do app.

### Propriedades de `page`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `content` | `Content` | sim |  | Cabeçalho e blocos da tela, na ordem em que aparecem. |
| `width` | `'narrow' \| 'normal' \| 'wide'` | não | `'normal'` | Largura máxima: 920, 1180 ou 1500 px. |

### Exemplo de `page`

```ts
page({
  width: 'narrow',
  content: [pageHead({ title: 'Configurações' }), panel({ title: 'Aparência', content: 'Tema, fonte e cor.' })],
})
```

<details><summary>HTML gerado</summary>

```html
<div class="page page-narrow">
  <header class="page-head">
    <div class="grow">
      <h1>Configurações</h1>
    </div>
  </header>
  <section class="panel">
    <div class="panel-head">
      <h2>Aparência</h2>
    </div>Tema, fonte e cor.</section>
</div>
```

</details>

## `pageHead`

Título da tela, uma linha de contexto e as ações principais.

- **Quando usar:** No topo de toda tela, uma vez só.
- **Evite:** Mais de um botão primário, ou repetir no subtítulo o que o título já diz.
- **Acessibilidade:** Gera o `<h1>`. As seções abaixo devem começar em `<h2>`.

### Propriedades de `pageHead`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `title` | `string` | sim |  | Título da tela; vira o único `<h1>`. |
| `subtitle` | `string` | não |  | Uma linha de contexto, apagada, embaixo do título. |
| `actions` | `Content` | não |  | Botões à direita; descem de linha quando falta espaço. |

### Exemplo de `pageHead`

```ts
pageHead({
  title: 'Biblioteca',
  subtitle: '142 estudos · 38 ainda não abertos',
  actions: [button({ label: 'Organizar' }), button({ label: 'Adicionar estudo', variant: 'primary' })],
})
```

<details><summary>HTML gerado</summary>

```html
<header class="page-head">
  <div class="grow">
    <h1>Biblioteca</h1>
    <p class="muted">142 estudos · 38 ainda não abertos</p>
  </div>
  <div class="row row-wrap">
    <button class="btn" type="button">Organizar</button>
    <button class="btn btn-primary" type="button">Adicionar estudo</button>
  </div>
</header>
```

</details>

## `panel`

Caixa que agrupa um assunto, um tom acima do fundo.

- **Quando usar:** Para agrupar campos, dados ou um gráfico sobre a mesma coisa.
- **Evite:** Painel dentro de painel, ou um painel para cada item de lista (use `card` ou `miniList`).
- **Acessibilidade:** É um `<section>` com `<h2>`: aparece na navegação por títulos do leitor de tela.

### Propriedades de `panel`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `title` | `string` | não |  | Assunto do painel; vira `<h2>`. |
| `note` | `Content` | não |  | Nota apagada (ou selo) à direita do título. |
| `content` | `Content` | sim |  | O que vai dentro. |

### Exemplo de `panel`

```ts
panel({ title: 'Foco por dia', note: 'últimos 7 dias', content: 'O gráfico vai aqui.' })
```

<details><summary>HTML gerado</summary>

```html
<section class="panel">
  <div class="panel-head">
    <h2>Foco por dia</h2>
    <span class="small muted">últimos 7 dias</span>
  </div>O gráfico vai aqui.</section>
```

</details>
