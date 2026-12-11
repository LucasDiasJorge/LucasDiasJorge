// Sinapse UI — todos os componentes tipados. Cada um recebe um objeto e devolve SafeHtml, pronto para o html`` ou para innerHTML.
//   import { button, panel } from './sinapse/ui/index.js';
//   view.innerHTML = String(panel({ title: 'Conta', content: button({ label: 'Salvar', variant: 'primary' }) }));
export * from './page.js';
export * from './controls.js';
export * from './forms.js';
export * from './data.js';
export * from './lists.js';
export * from './navigation.js';
export type { Attrs, Content } from './shared.js';
