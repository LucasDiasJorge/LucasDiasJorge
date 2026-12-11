// Lê a documentação (TSDoc) direto da fonte dos componentes: é a única origem do docs/ e da galeria.
// Formato esperado: comentário de bloco antes de cada `export function` e de cada propriedade de interface (uma por linha).
// O que faltar vira erro, então um componente sem documentação não passa no build.
import { readdir, readFile } from 'node:fs/promises';
import { basename, join } from 'node:path';

export interface PropDoc { name: string; type: string; required: boolean; text: string; fallback: string }
export interface InterfaceDoc { name: string; props: PropDoc[] }
export interface ComponentDoc { name: string; text: string; when: string; avoid: string; a11y: string; example: string; signature: string; interfaces: InterfaceDoc[] }
export interface GroupDoc { id: string; title: string; text: string; components: ComponentDoc[] }

const ORDER = ['page', 'controls', 'forms', 'data', 'lists', 'navigation'];
const clean = (block: string): string => block.replace(/^\/\*\*\s?/, '').replace(/\s*\*\/$/, '').split('\n').map((l) => l.replace(/^\s*\* ?/, '')).join('\n').trim();
/** Separa o texto inicial e cada @marca de um comentário já limpo. */
function tags(comment: string): Record<string, string> {
  const [text, ...rest] = comment.split(/^@(?=[a-z]+\b)/m);
  return { text: text.trim(), ...Object.fromEntries(rest.map((part) => { const at = part.search(/\s/); return [part.slice(0, at), part.slice(at + 1).trim()]; })) };
}

/** Todos os grupos, na ordem da documentação. Lança um erro com a lista completa do que falta documentar. */
export async function readGroups(uiDir: string): Promise<GroupDoc[]> {
  const missing: string[] = [];
  const files = (await readdir(uiDir)).filter((f) => f.endsWith('.ts') && f !== 'index.ts' && f !== 'shared.ts');
  const rank = (f: string): number => { const at = ORDER.indexOf(basename(f, '.ts')); return at < 0 ? ORDER.length : at; };
  const groups: GroupDoc[] = [];

  for (const file of files.sort((a, b) => rank(a) - rank(b))) {
    const source = (await readFile(join(uiDir, file), 'utf8')).replace(/\r\n/g, '\n');
    const head = /^\/\*\* @titulo (.+)\n([\s\S]*?)\*\//.exec(source);
    if (!head) missing.push(`${file}: falta o comentário "/** @titulo …" no topo`);

    const interfaces = new Map<string, InterfaceDoc>();
    for (const [, name, body] of source.matchAll(/^export interface (\w+)(?:<\w+>)? \{\n([\s\S]*?)^\}/gm)) {
      const props: PropDoc[] = [];
      let comment = '';
      for (const line of body.split('\n').map((l) => l.trim()).filter(Boolean)) {
        if (line.startsWith('/**') && line.endsWith('*/')) { comment = clean(line); continue; }
        const prop = /^(\w+)(\??): (.+);$/.exec(line);
        if (!prop) { missing.push(`${file}: ${name}: não entendi a linha "${line}" (uma propriedade por linha)`); continue; }
        if (!comment) missing.push(`${file}: ${name}.${prop[1]} sem comentário`);
        const [text, fallback = ''] = comment.split(/\s*@padrao\s+/);
        props.push({ name: prop[1], type: prop[3], required: !prop[2], text, fallback });
        comment = '';
      }
      interfaces.set(name, { name, props });
    }

    const components: ComponentDoc[] = [];
    for (const found of source.matchAll(/^export (?:async )?function (\w+)(.*)\{$/gm)) {
      const [, name, signature] = found;
      const block = /\/\*\*(?:(?!\*\/)[\s\S])*\*\/\n$/.exec(source.slice(0, found.index))?.[0];
      const tag = block ? tags(clean(block.trim())) : {};
      for (const each of ['text', 'quando', 'evite', 'acessibilidade', 'example']) if (!tag[each]) missing.push(`${file}: ${name}() sem ${each === 'text' ? 'descrição' : `@${each}`}`);
      // As interfaces que a assinatura usa, e as que essas usam.
      const used: InterfaceDoc[] = [];
      const collect = (text: string): void => {
        for (const [word] of text.matchAll(/\b[A-Z]\w+/g)) {
          const doc = interfaces.get(word);
          if (doc && !used.includes(doc)) { used.push(doc); doc.props.forEach((p) => collect(p.type)); }
        }
      };
      collect(signature);
      components.push({ name, text: tag.text ?? '', when: tag.quando ?? '', avoid: tag.evite ?? '', a11y: tag.acessibilidade ?? '', example: tag.example ?? '', signature, interfaces: used });
    }
    // Um export em outro formato escaparia da conferência acima: melhor acusar.
    for (const [, name] of source.matchAll(/^export (?:const|let|class|default) (\w+)/gm)) missing.push(`${file}: "${name}" precisa ser export function para entrar na documentação`);
    groups.push({ id: basename(file, '.ts'), title: head?.[1].trim() ?? file, text: head ? clean(head[2]) : '', components });
  }
  if (missing.length) throw new Error(`Documentação incompleta:\n  - ${missing.join('\n  - ')}`);
  return groups;
}

/** Roda o @example com os componentes compilados e devolve o HTML. */
export function runExample(component: ComponentDoc, scope: Record<string, unknown>): string {
  try {
    const value: unknown = new Function(...Object.keys(scope), `return (${component.example});`)(...Object.values(scope));
    return Array.isArray(value) ? value.map(String).join('\n') : String(value);
  } catch (error) {
    throw new Error(`O exemplo de ${component.name}() falhou: ${error instanceof Error ? error.message : error}`);
  }
}

/** Quebra o HTML em linhas indentadas, para ler na documentação. */
export function formatHtml(source: string): string {
  let depth = 0;
  return source.replace(/>\s*<(?!\/(?:svg|path|circle|rect)|path|circle|rect)/g, '>\n<').split('\n').map((line) => {
    const opens = [...line.matchAll(/<(\w+)\b[^>]*?(\/?)>/g)].filter((m) => !m[2] && !/^(input|br|img|hr)$/.test(m[1])).length;
    const closes = [...line.matchAll(/<\/\w+>/g)].length;
    const before = line.startsWith('</') ? depth - 1 : depth;
    depth += opens - closes;
    return '  '.repeat(Math.max(0, before)) + line;
  }).join('\n');
}
