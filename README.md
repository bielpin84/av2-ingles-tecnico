# Software Release Mission

Jogo educativo de inglês técnico que simula as etapas de lançamento de software. Responda aos desafios de cinco fases para preparar a versão 2.0.

## Executar localmente

Instale Node.js e npm e execute:

```sh
npm install
npm run dev
```

Abra no navegador o endereço informado pelo Vite. Para gerar e testar a versão de produção, execute `npm run build` e `npm run preview`.

O jogo funciona no navegador, sem conta ou banco de dados. O progresso fica em memória e é reiniciado ao atualizar a página. As perguntas ficam em `src/game/content.ts` e as regras em `src/game/engine.ts`.
