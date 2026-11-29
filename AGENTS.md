# AGENTS.md — DigitalHub Development Guide for AI Agents

Este documento é a diretriz mestre para qualquer agente de Inteligência Artificial atuando no projeto **DigitalHub**.

---

## 1. Contexto do Projeto
O **DigitalHub** é uma plataforma de e-commerce Full Stack para comercialização e download de produtos digitais (e-books, templates, cursos, recursos). Foi concebido no âmbito do desafio técnico de Desenvolvedor Full Stack Júnior da empresa **Juntos Se Faz**.

## 2. Padrão AI Development Continuity (AIDC)
Todos os agentes (Gemini, Claude, ChatGPT, Codex, Copilot, Cursor, etc.) operam sob o padrão AIDC:
1. **Independência de Histórico de Chat**: O contexto reside nos documentos versionados, não na janela de conversa da ferramenta.
2. **Respeito à Arquitetura**: Manter rigorosamente o padrão Monólito Modular, Clean Architecture e Domain-Driven Design (DDD) pragmático.
3. **Isolamento do Domínio**: Camadas de domínio não devem possuir dependência de frameworks (NestJS, Prisma, HTTP).
4. **Qualidade Verificada**: Não marcar tarefas como concluídas sem verificação real (compilação, tipos, testes).
5. **Preservação de Trabalho**: Não sobrescrever ou deletar arquivos sem análise prévia.
6. **Atualização Contínua**: Cada tarefa concluída exige atualização dos arquivos em `.ai/`.

## 3. Estrutura de Documentação
- `docs/PROJECT.md`: Visão do produto, requisitos e regras de negócio.
- `docs/ARCHITECTURE.md`: Arquitetura técnica, monorepo, banco de dados, fluxos de pagamento e segurança.
- `docs/DEVELOPMENT.md`: Guia de configuração de ambiente local, variáveis, docker e comandos.
- `docs/AI_USAGE.md`: Registro de uso de inteligência artificial durante o desenvolvimento.
- `.ai/PLAN.md`: Planejamento detalhado com tarefas, dependências e status.
- `.ai/PROGRESS.md`: Estado real atualizado do progresso da aplicação.
- `.ai/DECISIONS.md`: Registro formal de decisões de arquitetura e tecnologia (ADR).
- `.ai/NEXT_TASK.md`: Definição clara da próxima tarefa prioritária a ser executada.

## 4. Stack Tecnológica
- **Linguagem**: TypeScript em 100% do projeto.
- **Frontend**: Next.js 16 (App Router), React, Tailwind CSS, shadcn/ui, React Hook Form, Zod, TanStack Query.
- **Backend**: NestJS, Node.js, class-validator, class-transformer, Swagger / OpenAPI.
- **Banco de Dados & ORM**: PostgreSQL, Prisma ORM.
- **Testes**: Vitest (Unitários), Supertest (Integração API), Playwright (E2E).
- **Infraestrutura**: pnpm workspaces, Docker, Docker Compose.

## 5. Protocolo de Início de Trabalho
Antes de qualquer modificação de código:
1. Ler este `AGENTS.md`.
2. Consultar `docs/PROJECT.md` e `docs/ARCHITECTURE.md`.
3. Consultar `.ai/PLAN.md`, `.ai/PROGRESS.md` e `.ai/NEXT_TASK.md`.
4. Verificar status do Git e inspecionar código existente.
5. Caso haja divergência entre documentação e código real, corrigir a documentação primeiro.

## 6. Controle de Execução de Tarefas

O desenvolvimento do DigitalHub deve seguir um modelo de execução controlada pelo usuário.

### 6.1. Regra de uma tarefa por execução
- Execute exclusivamente a tarefa prioritária identificada em `.ai/NEXT_TASK.md`.
- Não inicie outras tarefas do planejamento automaticamente.
- A conclusão de uma tarefa não representa autorização para iniciar a próxima.
- Não execute várias TASKs em sequência, mesmo que sejam dependentes ou estejam descritas no mesmo planejamento.

### 6.2. Autonomia dentro da tarefa
O agente possui autonomia para concluir integralmente a tarefa autorizada, incluindo:
- Análise e planejamento da implementação.
- Alterações de código necessárias.
- Criação e atualização de arquivos.
- Refatorações diretamente relacionadas ao escopo.
- Correção de erros encontrados durante a implementação.
- Execução de testes, validação de tipos e lint.

Não é necessário solicitar autorização para cada pequena alteração necessária dentro do escopo da tarefa atual.

### 6.3. Limites de escopo
- Não implemente funcionalidades pertencentes a tarefas futuras.
- Não antecipe etapas do planejamento por iniciativa própria.
- Não amplie significativamente o escopo da tarefa sem justificativa.
- Se identificar uma dependência ou bloqueio que exija outra TASK, documente o problema e solicite autorização antes de executá-la.
- Correções pequenas e indispensáveis para validar a tarefa atual podem ser realizadas, desde que não representem uma nova funcionalidade independente.

### 6.4. Ponto de parada obrigatório
Após concluir a tarefa atual:

1. Execute as validações necessárias.
2. Atualize todos os documentos de continuidade aplicáveis.
3. Defina a próxima tarefa prioritária em `.ai/NEXT_TASK.md`, sem iniciá-la.
4. Apresente um relatório de conclusão contendo alterações realizadas, testes executados, resultados e pendências.
5. Encerre a execução e aguarde uma nova instrução explícita do usuário.

Se a tarefa não puder ser concluída, registre o estado real da implementação, o que falta e o motivo da interrupção.

### 6.5. Precedência das instruções
Estas regras de controle de execução prevalecem sobre instruções genéricas que incentivem a continuidade automática do desenvolvimento.

**Regra obrigatória: uma TASK por execução. Conclua, documente, apresente o relatório e aguarde autorização para a próxima.**

## 7. Protocolo de Encerramento de Tarefas

1. Executar testes e checagem de tipos pertinentes.
2. Atualizar `.ai/PROGRESS.md` com o estado real da implementação.
3. Atualizar `.ai/PLAN.md` com o status da tarefa.
4. Definir a próxima tarefa em `.ai/NEXT_TASK.md`, sem executá-la.
5. Registrar decisões arquiteturais relevantes em `.ai/DECISIONS.md`.
6. Registrar o uso da IA em `docs/AI_USAGE.md`.
7. Apresentar um relatório de conclusão ao usuário.
8. Encerrar a execução e aguardar autorização explícita para iniciar outra tarefa.

**Importante:** se a tarefa estiver incompleta, não a marque como concluída. Registre o ponto exato da interrupção para permitir a continuidade por outro agente.
