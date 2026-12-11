# My-Front-pack

Kit de interface no estilo Sinapse, escrito em TypeScript e sem dependências em execução. Vem como skill do Claude Code (`sinapse-ui/`), mas funciona em qualquer projeto web.

## Usar em um projeto

Precisa de Node 22.18 ou mais novo.

```
node sinapse-ui/scripts/scaffold.ts <pasta-do-projeto> --no-template
```

```ts
import { button, panel } from './sinapse/ui/index.js';

view.innerHTML = String(panel({ title: 'Conta', content: button({ label: 'Salvar', variant: 'primary' }) }));
```

A página precisa carregar `sinapse/sinapse.css` e `sinapse/components.css`. Sem `--no-template`, o comando também cria um `index.html` pronto.

## Documentação

- [Componentes em TypeScript](sinapse-ui/docs/README.md): propriedades, quando usar, acessibilidade e exemplos
- [Catálogo de classes e exemplos em HTML](sinapse-ui/reference/components.md)
- Galeria ao vivo: `node sinapse-ui/scripts/serve.ts` e abra <http://localhost:5173/showcase.html>

## Desenvolver

```
cd sinapse-ui
npm install
npm test
```

A fonte fica em `src/`. As pastas `assets/*.js`, `assets/ui/` e `docs/` são geradas: não edite à mão.
