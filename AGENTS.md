<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Instruções para agentes da Central

## Mobile-first e serverless

- Preserve a arquitetura e as convenções do projeto. Use JavaScript ou TypeScript conforme o código existente.
- Planeje a interface primeiro para telas estreitas e interação por toque. Valide teclado, foco, formulários e estados de carregamento e erro.
- Mantenha funções serverless sem estado local persistente. Defina limites de tempo para chamadas externas, trate falhas e considere idempotência para operações que podem se repetir.
- Confira as cotas gratuitas na documentação oficial antes de aumentar consumo. Use permissões mínimas no GitHub Actions e valide em preview ou homologação quando disponível.
- Mantenha credenciais no gerenciador de secrets do ambiente. Nunca versione chaves, tokens, senhas, URLs com credenciais ou arquivos com valores reais. Use nomes e placeholders na documentação e mantenha chaves privilegiadas no servidor, fora dos logs.

- Preserve a arquitetura com Next.js na Vercel, Neon e automações no GitHub Actions. Confirme em qual runtime Vercel cada rota executa. Preserve a separação entre os bancos de preview e produção e use conexões Neon adequadas a workloads serverless. Versione alterações de dados e valide a compatibilidade com os dados existentes.

## Skills e revisão

- Mantenha as skills que a aplicação carrega em `skills/` e as instruções de engenharia em `.agents/skills/`. Preserve os caminhos e o carregamento das skills da aplicação.
- Leia [`gemini-api-dev`](.agents/skills/gemini-api-dev/SKILL.md) obrigatoriamente antes de criar ou alterar chamadas Gemini. Use [`gemini-api-cli`](.agents/skills/gemini-api-cli/SKILL.md) para tarefas com o CLI do Gemini. Para GitHub Actions, confira as instruções do projeto e a documentação oficial sobre eventos, permissões e secrets.
- Use [Elephant-Goldfish](.agents/skills/spec-review-egm/SKILL.md) e o [modelo de spec](docs/specs/TEMPLATE_SPEC.md) para mudanças médias ou grandes, incluindo alterações de contrato, schema, autenticação, integração externa ou deploy. Obtenha revisão cega antes de implementar e execute os smoke tests da spec ao concluir. Execute `npm run typecheck` antes de abrir o PR.
