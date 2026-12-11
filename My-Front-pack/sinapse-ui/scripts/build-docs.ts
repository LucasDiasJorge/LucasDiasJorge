#!/usr/bin/env node
// Gera docs/ a partir do TSDoc de src/ui/*.ts: uma página por grupo, com propriedades, regras, exemplo e o HTML que ele produz.
//   npm run build        (compila antes; este script usa assets/ui/index.js)
// Falha se algum componente ou propriedade estiver sem documentação, ou se um exemplo não rodar.
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { formatHtml, readGroups, runExample } from './lib/docs.ts';
import type { ComponentDoc, InterfaceDoc } from './lib/docs.ts';

const skill = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const load = (file: string): Promise<Record<string, unknown>> => import(pathToFileURL(join(skill, 'assets', file)).href);
const scope: Record<string, unknown> = { ...(await load('core.js')), ...(await load('ui/index.js')) };
const groups = await readGroups(join(skill, 'src', 'ui'));

const NOTE = '<!-- GERADO por scripts/build-docs.ts a partir de src/ui/*.ts: não edite à mão. -->';
const cell = (text: string): string => text.replace(/\|/g, '\\|');
const propTable = (doc: InterfaceDoc): string => [
  '| Propriedade | Tipo | Obrigatória | Padrão | Descrição |',
  '|---|---|---|---|---|',
  ...doc.props.map((p) => `| \`${p.name}\` | \`${cell(p.type)}\` | ${p.required ? 'sim' : 'não'} | ${p.fallback ? (/^('.*'|true|false|\d+)$/.test(p.fallback) ? `\`${p.fallback}\`` : p.fallback) : ''} | ${cell(p.text)} |`),
].join('\n');

const componentPage = (c: ComponentDoc): string => `## \`${c.name}\`

${c.text}

- **Quando usar:** ${c.when}
- **Evite:** ${c.avoid}
- **Acessibilidade:** ${c.a11y}

### Propriedades de \`${c.name}\`

${c.interfaces.map((doc, i) => `${i ? `**\`${doc.name}\`**\n\n` : ''}${propTable(doc)}`).join('\n\n')}

### Exemplo de \`${c.name}\`

\`\`\`ts
${c.example}
\`\`\`

<details><summary>HTML gerado</summary>

\`\`\`html
${formatHtml(runExample(c, scope))}
\`\`\`

</details>
`;

const out = join(skill, 'docs');
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const g of groups) {
  await writeFile(join(out, `${g.id}.md`), `${NOTE}\n\n# ${g.title}\n\n${g.text}\n\nNesta página: ${g.components.map((c) => `[\`${c.name}\`](#${c.name.toLowerCase()})`).join(' · ')}\n\n${g.components.map(componentPage).join('\n')}`);
}
await writeFile(join(out, 'README.md'), `${NOTE}

# Componentes em TypeScript

Cada componente é uma função: recebe um objeto tipado e devolve HTML seguro, com todo texto escapado.

\`\`\`ts
import { button, panel } from './sinapse/ui/index.js';

view.innerHTML = String(
  panel({ title: 'Conta', content: button({ label: 'Salvar', variant: 'primary', attrs: { id: 'salvar' } }) }),
);
document.querySelector('#salvar')?.addEventListener('click', salvar);
\`\`\`

Três regras valem para todos:

1. **Texto é escapado.** Para compor, passe outro componente ou o template \`html\`. Use \`raw()\` só com marcação sua, nunca com dados.
2. **Eventos ficam fora.** Marque o elemento com \`attrs: { id }\` ou \`data-*\` e ligue com \`addEventListener\`. \`attrs\` recusa \`onclick\` e parecidos.
3. **Links perigosos viram \`#\`.** \`href\` com \`javascript:\` ou \`data:\` não passa.

${groups.map((g) => `## [${g.title}](${g.id}.md)\n\n${g.text}\n\n| Componente | Para quê |\n|---|---|\n${g.components.map((c) => `| [\`${c.name}\`](${g.id}.md#${c.name.toLowerCase()}) | ${cell(c.text.replace(/\n/g, ' '))} |`).join('\n')}`).join('\n\n')}

## O que não é função tipada

Diálogo, aviso (toast), paleta Ctrl+K, roteador e tema estão em \`assets/sinapse.js\`. As peças de curso, trilha e comparação existem só como exemplo de HTML em \`components/\`. O catálogo completo está em [reference/components.md](../reference/components.md).
`);
console.log(`✓ docs/ (${groups.reduce((n, g) => n + g.components.length, 0)} componentes em ${groups.length} páginas)`);
