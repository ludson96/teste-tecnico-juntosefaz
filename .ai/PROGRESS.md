# Progresso do Desenvolvimento — DigitalHub

Última atualização: 28/11/2026

## Funcionalidades Concluídas
- [x] Estruturação completa do padrão AI Development Continuity (AIDC).
- [x] Elaboração do Plano de Implementação detalhado.
- [x] Criação de `AGENTS.md` e diretórios `docs/` e `.ai/`.
- [x] Configuração da arquitetura Monólito Modular com Clean Architecture e DDD Pragmático (ADR-006).
- [x] Criação da estrutura Monorepo com `pnpm-workspace.yaml`, raiz `package.json`, `.gitignore`, `.env.example`, `docker-compose.yml`.
- [x] Configuração de `@digitalhub/shared` (com types e enums de domínio).
- [x] Configuração de `@digitalhub/api` (NestJS modular com dependências mapeadas) e `@digitalhub/web` (Next.js 16).
- [x] Modelagem do banco de dados relacional em `prisma/schema.prisma` com todas as 10 entidades mapeadas.
- [x] Configuração de valores monetários estritamente inteiros em centavos.
- [x] Criação do script de seed completo (`prisma/seed.ts`).
- [x] Backend: Módulo de Usuários e Autenticação (JWT, DTOs, Guards, Swagger).
- [x] Backend: Módulo de Categorias e Produtos com busca e paginação.
- [x] Backend: Módulo de Carrinho com restrição de quantidade única.
- [x] Backend: Módulo de Pedidos com snapshots de preço unitário e histórico transacional.
- [x] Backend: Módulo de Pagamentos com `PaymentGateway` desacoplado, adaptador `JuntosSeFazPaymentAdapter`, webhooks e concessão de acessos.
- [x] Backend: Módulo de Downloads e Proteção de Arquivos (`modules/downloads`) com stream autenticado e verificação de posse.
- [x] 100% dos testes unitários passando no Vitest (18 testes automatizados em 5 suítes).
- [x] Frontend: Base e Design System configurados em `apps/web` (Next.js 16, Tailwind CSS, shadcn/ui, AuthContext e CartContext).
- [x] Frontend: Catálogo de Produtos e Detalhes (`TASK-10`) com filtros e busca em tempo real.
- [x] Frontend: Autenticação, Carrinho e Checkout (`TASK-11`) com PIX, Cartão e Boleto.
- [x] Frontend: Área do Cliente e Central de Downloads (`TASK-12`):
  - Página `/my-downloads`: Listagem de produtos digitais adquiridos e botão de download com stream direto via Blob da API autenticada (`/api/downloads/:productId`).
  - Página `/orders`: Histórico de compras com data, total em reais formatado, contagem de itens, status colorido (`PAID`, `PENDING`, `CANCELLED`) e botão de ação direta para pagamento pendente.
  - Compilação validada com sucesso no Next.js 16 (9 rotas otimizadas).

## Funcionalidades em Andamento
- [ ] TASK-13: Frontend: Painel Administrativo (`/admin` com cadastro de novos produtos, upload de capas, estatísticas de vendas e listagem geral de pedidos).

## Testes Executados
- Nenhum teste de código executado nesta fase preliminar de planejamento.

## Problemas Conhecidos / Riscos
- A URL pública `https://www.juntosefaz.com.br/gateway/docs` não expõe especificação REST aberta; arquitetura desenhada com Adapter desacoplado permitindo injeção do endpoint ou mock auditável em testes.

## Pendências Técnicas
- Iniciar setup estrutural do pnpm workspace.
