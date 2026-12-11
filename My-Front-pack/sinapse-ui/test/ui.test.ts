// Segurança e acessibilidade dos componentes, e a conferência da documentação. Rode com: npm test (compila antes).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { join } from 'node:path';
import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import * as core from '../assets/core.js';
import * as ui from '../assets/ui/index.js';
import { readGroups, runExample } from '../scripts/lib/docs.ts';

const uiDir = join(import.meta.dirname, '..', 'src', 'ui');

test('texto e atributos são escapados', () => {
  const out = String(ui.button({ label: '<img src=x onerror=1>', attrs: { 'data-x': '"><script>' } }));
  assert.doesNotMatch(out, /<img|<script/);
  assert.match(out, /&lt;img/);
});

test('href que executa código vira #', () => {
  for (const href of ['javascript:alert(1)', ' JavaScript:alert(1)', 'java\tscript:alert(1)', 'data:text/html,x']) {
    assert.match(String(ui.card({ title: 'x', href })), /href="#"/);
  }
  assert.match(String(ui.button({ label: 'x', href: 'https://exemplo.com/a?b=1' })), /href="https:\/\/exemplo\.com\/a\?b=1"/);
});

test('attrs recusa eventos e nomes inválidos', () => {
  assert.throws(() => ui.button({ label: 'x', attrs: { onclick: 'alert(1)' } }));
  assert.throws(() => ui.button({ label: 'x', attrs: { 'a b': '1' } }));
});

test('a cor do chip não abre outra regra CSS', () => {
  assert.doesNotMatch(String(ui.chip({ label: 'x', color: 'red;position:fixed' })), /;position/);
});

test('progresso e gráfico ficam entre 0 e 100', () => {
  assert.match(String(ui.progress({ value: 250 })), /width:100%/);
  assert.match(String(ui.progress({ value: Number.NaN })), /width:0%/);
  assert.match(String(ui.weekChart({ label: 'x', max: 0, days: [{ label: 'seg', value: 0 }] })), /height:0%/);
});

test('campo liga rótulo e ajuda, e o select marca a opção', () => {
  const out = String(ui.field({ id: 'a', label: 'A', type: 'select', value: 2, hint: 'h', options: [{ value: '1', label: 'um' }, { value: '2', label: 'dois' }] }));
  assert.match(out, /for="a"[\s\S]*id="a"[\s\S]*aria-describedby="a-ajuda"[\s\S]*id="a-ajuda"/);
  assert.match(out, /value="2" selected>dois/);
});

test('tabela sem linhas vira estado vazio', () => {
  assert.match(String(ui.table({ label: 'x', columns: [], rows: [] })), /class="empty"/);
});

test('todo componente exportado está documentado e o exemplo roda', async () => {
  const components = (await readGroups(uiDir)).flatMap((g) => g.components);
  assert.deepEqual(components.map((c) => c.name).sort(), Object.keys(ui).sort());
  for (const c of components) assert.match(runExample(c, { ...core, ...ui }), /^</, c.name);
});

test('falta de documentação é acusada', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'ui-'));
  await writeFile(join(dir, 'x.ts'), '/** @titulo X\n * x */\nexport interface XProps {\n  a: string;\n}\nexport function x({ a }: XProps): string {\n  return a;\n}\n');
  await assert.rejects(readGroups(dir), /XProps\.a sem comentário[\s\S]*x\(\) sem descrição/);
});
