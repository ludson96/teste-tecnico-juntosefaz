# Próxima Tarefa Prioritária — DigitalHub

## Identificador da Tarefa
**TASK-02: Configuração do Monorepo e Workspace**

## Objetivo
Configurar a estrutura raiz do repositório utilizando `pnpm workspaces`, inicializando as pastas dos projetos `apps/web` (Next.js), `apps/api` (NestJS) e `packages/shared`, com scripts orquestrados na raiz.

## Arquivos e Módulos Envolvidos
- `package.json` (raiz)
- `pnpm-workspace.yaml`
- `apps/web/package.json`
- `apps/api/package.json`
- `packages/shared/package.json`
- `.gitignore`

## Pré-requisitos
- Aprovação do plano de implementação e das diretrizes pelo desenvolvedor.

## Critérios de Conclusão
- Arquivo `pnpm-workspace.yaml` configurado.
- Estruturas de pastas `apps/` e `packages/` criadas e reconhecidas pelo workspace.
- Execução de `pnpm install` sem erros de dependência.
