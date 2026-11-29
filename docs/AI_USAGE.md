# Registro de Uso de Inteligência Artificial — DigitalHub

Este documento registra a utilização de assistentes e ferramentas de IA durante as fases do projeto, conforme exigência de transparência técnica do desafio.

| Data | Ferramenta | Etapa | Finalidade | Revisão / Validações Humanas |
|---|---|---|---|---|
| 28/11/2026 | Antigravity (Google DeepMind) | Fase 1 — Planejamento | Estruturação do plano de implementação, desenho da arquitetura monorepo e criação dos documentos AIDC | Validação dos requisitos do desafio, ajuste da modelagem Prisma e definição das regras de negócio |
| 28/11/2026 | Antigravity (Google DeepMind) | Fase 1 — Planejamento | Atualização da versão do frontend para Next.js 16 nos documentos do AIDC e ADR-005 | Definição da stack frontend moderna com Next.js 16 |
| 28/11/2026 | Antigravity (Google DeepMind) | Fase 1 — Planejamento | Diagnóstico da estrutura existente e adequação das diretrizes para Clean Architecture e DDD Pragmático (ADR-006) | Validação das regras de dependência estritas e isolamento do domínio |
| 28/11/2026 | Antigravity (Google DeepMind) | Fase 1 — Estruturação | Conclusão da TASK-02: Configuração do Monorepo, pnpm workspaces, apps/api, apps/web (Next.js 16) e packages/shared | Validação da estrutura de monorepo e instalação do gerenciador de pacotes |
| 28/11/2026 | Antigravity (Google DeepMind) | Fase 1 — Persistência | Conclusão da TASK-03: Modelagem relacional do banco com Prisma ORM, enums de status, script de seeds e geração do Prisma Client | Validação das relações, integridade e conformidade de preços em centavos |
| 28/11/2026 | Antigravity (Google DeepMind) | Fase 2 — Backend Core | Conclusão da TASK-04: Módulos de Users e Auth com Clean Architecture, JWT, Swagger, DTOs e testes unitários Vitest | Validação do isolamento de domínio e 100% de sucesso nos testes unitários |
| 28/11/2026 | Antigravity (Google DeepMind) | Fase 2 — Backend Core | Conclusão da TASK-05: Módulos de Products e Categories com filtros, busca textual, paginação, proteção RBAC e testes Vitest | Validação das regras de preços em centavos e 9 testes unitários passando |
| 28/11/2026 | Antigravity (Google DeepMind) | Fase 2 — Backend Core | Conclusão da TASK-06: Módulos de Cart e Orders com regra de produto perpétuo, snapshot de preços e testes Vitest | Validação de integridade financeira e 13 testes unitários passando |
| 28/11/2026 | Antigravity (Google DeepMind) | Fase 3 — Pagamentos | Conclusão da TASK-07: Módulo de Payments com PaymentGateway desacoplado, JuntosSeFazAdapter, webhooks e liberação de acessos | Validação da concessão de downloads condicionada à aprovação e 15 testes unitários passando |
| 29/11/2026 | Antigravity (Google DeepMind) | Fase 4 — Downloads Seguros | Conclusão da TASK-08: Módulo de Downloads e Proteção de Arquivos, entrega via stream autenticado e testes Vitest | Validação do bloqueio a acessos não autorizados e 18 testes unitários passando |
| 29/11/2026 | Antigravity (Google DeepMind) | Fase 4 — Frontend Base | Conclusão da TASK-09: Configuração do Next.js 16, Tailwind CSS, shadcn/ui, Contextos reativos e compilação validada | Sucesso no build estático com TypeScript e design system |
| 29/11/2026 | Antigravity (Google DeepMind) | Fase 4 — Catálogo Web | Conclusão da TASK-10: Vitrine de produtos (/catalog), filtros por categoria, busca textual, card de produto e página de detalhes | Rotas estáticas e dinâmicas compiladas no Next.js 16 |
| 29/11/2026 | Antigravity (Google DeepMind) | Fase 4 — Checkout Web | Conclusão da TASK-11: Telas de autenticação (/login, /register), carrinho (/cart) e checkout interativo (/checkout/[orderId]) | Validação de QR Code PIX, pooling reativo e confirmação visual de pagamentos |
| 29/11/2026 | Antigravity (Google DeepMind) | Fase 4 — Área do Cliente | Conclusão da TASK-12: Central de downloads (/my-downloads) com stream autenticado e histórico de compras (/orders) | Validação do fluxo de download no navegador e histórico de pedidos |
