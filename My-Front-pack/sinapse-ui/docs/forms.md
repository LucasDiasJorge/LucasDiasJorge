<!-- GERADO por scripts/build-docs.ts a partir de src/ui/*.ts: não edite à mão. -->

# Formulários

Campos com rótulo, ajuda e caixas de seleção.

Nesta página: [`field`](#field) · [`fieldGrid`](#fieldgrid) · [`check`](#check)

## `field`

Campo de formulário completo: rótulo, controle e ajuda.

- **Quando usar:** Para qualquer entrada de texto, número, data, cor ou escolha em lista.
- **Evite:** Asterisco de obrigatório: marque os opcionais. E `placeholder` no lugar do rótulo.
- **Acessibilidade:** Liga `label` e controle pelo `id`, e a ajuda por `aria-describedby`.

### Propriedades de `field`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `id` | `string` | sim |  | `id` do controle, único na página. Também vira o `name`. |
| `label` | `string` | sim |  | Rótulo em cima do campo. |
| `type` | `'text' \| 'search' \| 'email' \| 'url' \| 'password' \| 'number' \| 'date' \| 'color' \| 'textarea' \| 'select'` | não | `'text'` | Que controle desenhar. |
| `value` | `string \| number` | não |  | Valor inicial; no `select`, o `value` da opção escolhida. |
| `placeholder` | `string` | não |  | Exemplo dentro do campo vazio. Não substitui o rótulo. |
| `hint` | `string` | não |  | Ajuda embaixo do campo. |
| `optional` | `boolean` | não | `false` | Escreve "(opcional)" no rótulo. |
| `options` | `readonly FieldOption[]` | não |  | As opções, quando `type` é `select`. |
| `attrs` | `Attrs` | não |  | Atributos extras do controle, como `required` e `maxlength`. |

**`FieldOption`**

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `value` | `string` | sim |  | O valor enviado. |
| `label` | `string` | sim |  | O texto que a pessoa lê. |

### Exemplo de `field`

```ts
fieldGrid({ fields: [
  field({ id: 'nome', label: 'Objetivo', placeholder: 'Ex.: virar tech lead', optional: true }),
  field({ id: 'tema', label: 'Tema', type: 'select', value: 'claro', hint: 'Vale só neste aparelho.', options: [
    { value: 'escuro', label: 'Escuro' },
    { value: 'claro', label: 'Claro' },
  ] }),
] })
```

<details><summary>HTML gerado</summary>

```html
<div class="field-grid">
  <div class="field">
    <label for="nome">Objetivo <span class="faint">(opcional)</span>
    </label>
    <input id="nome" name="nome" type="text" placeholder="Ex.: virar tech lead" />
  </div>
  <div class="field">
    <label for="tema">Tema</label>
    <select id="tema" name="tema" aria-describedby="tema-ajuda">
      <option value="escuro">Escuro</option>
      <option value="claro" selected>Claro</option>
    </select>
    <p class="small faint" id="tema-ajuda">Vale só neste aparelho.</p>
  </div>
</div>
```

</details>

## `fieldGrid`

Põe campos curtos lado a lado, em colunas que quebram sozinhas.

- **Quando usar:** Para dois ou mais campos curtos do mesmo assunto.
- **Evite:** Textos longos (`textarea`), que pedem a largura toda.
- **Acessibilidade:** A ordem de leitura é a ordem da lista.

### Propriedades de `fieldGrid`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `fields` | `Content` | sim |  | Os `field` lado a lado. |

### Exemplo de `fieldGrid`

```ts
fieldGrid({ fields: [
  field({ id: 'inicio', label: 'Início', type: 'date' }),
  field({ id: 'horas', label: 'Horas por dia', type: 'number', value: 2 }),
] })
```

<details><summary>HTML gerado</summary>

```html
<div class="field-grid">
  <div class="field">
    <label for="inicio">Início</label>
    <input id="inicio" name="inicio" type="date" />
  </div>
  <div class="field">
    <label for="horas">Horas por dia</label>
    <input id="horas" name="horas" type="number" value="2" />
  </div>
</div>
```

</details>

## `check`

Caixa de seleção ou opção única, com o texto clicável.

- **Quando usar:** Para ligar e desligar, ou escolher entre poucas opções.
- **Evite:** Rótulo negativo ("Não enviar"): diga o que acontece ao marcar.
- **Acessibilidade:** O `<label>` envolve o controle, então o texto também é clicável.

### Propriedades de `check`

| Propriedade | Tipo | Obrigatória | Padrão | Descrição |
|---|---|---|---|---|
| `label` | `string` | sim |  | O que fica ligado quando marcado. |
| `name` | `string` | sim |  | `name` do controle. Nos `radio` do mesmo grupo, repita. |
| `type` | `'checkbox' \| 'radio'` | não | `'checkbox'` | Várias escolhas (`checkbox`) ou uma só (`radio`). |
| `value` | `string` | não |  | O valor enviado; diferencia os `radio` do mesmo grupo. |
| `checked` | `boolean` | não | `false` | Já começa marcado. |

### Exemplo de `check`

```ts
[
  check({ name: 'som', label: 'Tocar um som ao concluir um foco', checked: true }),
  check({ name: 'formato', type: 'radio', value: 'zip', label: 'Completo (.zip)', checked: true }),
  check({ name: 'formato', type: 'radio', value: 'json', label: 'Só dados (.json)' }),
]
```

<details><summary>HTML gerado</summary>

```html
<label class="check">
  <input type="checkbox" name="som" checked /> Tocar um som ao concluir um foco</label>
<label class="check">
  <input type="radio" name="formato" value="zip" checked /> Completo (.zip)</label>
<label class="check">
  <input type="radio" name="formato" value="json" /> Só dados (.json)</label>
```

</details>
