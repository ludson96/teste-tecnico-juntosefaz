# Planejamento Geral do Projeto — DigitalHub

Status possíveis: `PENDING`, `IN_PROGRESS`, `COMPLETED`, `BLOCKED`

| ID | Descrição | Objetivo | Dependências | Status |
|---|---|---|---|---|
| TASK-01 | Setup AIDC e Documentação Inicial | Criar arquivos de governança para continuidade entre agentes | Nenhuma | COMPLETED |
| TASK-02 | Configuração do Monorepo e Workspace | Inicializar pnpm workspace, `apps/web`, `apps/api` e `packages/shared` | TASK-01 | COMPLETED |
| TASK-03 | Configuração Docker e Prisma | Criar docker-compose.yml, schema.prisma e scripts de seed/migration | TASK-02 | COMPLETED |
| TASK-04 | Backend: Módulos de Auth e Usuários | Autenticação JWT, hash de senha e guardas de role (CUSTOMER, ADMIN) | TASK-03 | COMPLETED |
| TASK-05 | Backend: Catálogo (Produtos & Categorias) | CRUD de produtos e categorias com endpoints públicos e administrativos | TASK-04 | COMPLETED |
| TASK-06 | Backend: Carrinho e Pedidos | Lógica de regras digitais, cálculo em centavos e criação de pedidos | TASK-05 | COMPLETED |
| TASK-07 | Backend: Integração de Pagamento | Interface PaymentGateway, JuntosSeFazAdapter e status de transação | TASK-06 | COMPLETED |
| TASK-08 | Backend: Downloads e Proteção de Arquivos | Endpoint seguro de entrega de arquivos para pedidos aprovados | TASK-07 | COMPLETED |
| TASK-09 | Frontend: Base e Design System | Setup Next.js 16, Tailwind CSS e componentes shadcn/ui | TASK-02 | COMPLETED |
| TASK-10 | Frontend: Catálogo e Detalhes | Vitrine de produtos digitais, busca e filtros por categoria | TASK-09 | COMPLETED |
| TASK-11 | Frontend: Carrinho e Checkout | Interface de checkout com feedback visual e acompanhamento de status | TASK-10, TASK-07 | COMPLETED |
| TASK-12 | Frontend: Área do Cliente & Downloads | Histórico de compras e download de produtos adquiridos | TASK-11, TASK-08 | COMPLETED |
| TASK-13 | Frontend: Painel Administrativo | Gestão de produtos, pedidos e visualização de transações | TASK-10, TASK-05 | COMPLETED |
| TASK-14 | Testes Automatizados e Swagger | Testes unitários com Vitest, testes de integração e documentação Swagger | TASK-08, TASK-12 | COMPLETED |
| TASK-15 | Documentação e README | README.md completo com guia de execução, setup e arquitetura | Todas | COMPLETED |
| TASK-16 | Validação Final e Versionamento | Execução das suítes de testes, build e commit Git | Todas | COMPLETED |
