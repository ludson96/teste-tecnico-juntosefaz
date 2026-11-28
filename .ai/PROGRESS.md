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
- [x] Backend: Módulo de Carrinho (`Cart` e `CartItem`) com regra de quantidade única para produto digital perpétuo.
- [x] Backend: Regra de negócio de prevenção de compra duplicada (`userAlreadyOwnsProduct`), impedindo adicionar ao carrinho ou finalizar pedido de itens aos quais o usuário já possua acesso concedido.
- [x] Backend: Módulo de Pedidos (`Order` e `OrderItem`) com fixação de snapshot imutável de preço (`unitPrice`) em centavos e recálculo total seguro no backend.
- [x] Esvaziamento atômico do carrinho após criação bem-sucedida do pedido.
- [x] 100% dos testes unitários passando no Vitest (13 testes automatizados cobrindo Auth, Produtos, Categorias, Carrinho e Pedidos).

## Funcionalidades em Andamento
- [ ] TASK-07: Backend: Módulo de Pagamentos (abstração PaymentGateway, adaptador JuntosSeFazAdapter, transições de status e webhooks idempotentes).

## Testes Executados
- Nenhum teste de código executado nesta fase preliminar de planejamento.

## Problemas Conhecidos / Riscos
- A URL pública `https://www.juntosefaz.com.br/gateway/docs` não expõe especificação REST aberta; arquitetura desenhada com Adapter desacoplado permitindo injeção do endpoint ou mock auditável em testes.

## Pendências Técnicas
- Iniciar setup estrutural do pnpm workspace.
