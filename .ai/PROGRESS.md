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
- [x] Backend: Módulo de Categorias (`domain/Category`, `CategoryRepository`, `PrismaCategoryRepository`, `CategoriesController`).
- [x] Backend: Módulo de Catálogo de Produtos (`domain/Product`, `ProductRepository`, `PrismaProductRepository`, `ProductsService`, `ProductsController`).
- [x] Implementação de busca textual, filtro por categorias e paginação no catálogo público (`GET /api/products`).
- [x] Proteção das rotas de cadastro (`POST /api/products` e `POST /api/categories`) restritas a `ADMIN` via `RolesGuard`.
- [x] 100% dos testes unitários passando no Vitest (9 testes automatizados cobrindo Auth, Usuários, Produtos e Categorias com repositórios em memória).

## Funcionalidades em Andamento
- [ ] TASK-06: Backend: Carrinho e Pedidos (validação de regras de produtos digitais, prevenção de compras duplicadas e persistência transacional).

## Testes Executados
- Nenhum teste de código executado nesta fase preliminar de planejamento.

## Problemas Conhecidos / Riscos
- A URL pública `https://www.juntosefaz.com.br/gateway/docs` não expõe especificação REST aberta; arquitetura desenhada com Adapter desacoplado permitindo injeção do endpoint ou mock auditável em testes.

## Pendências Técnicas
- Iniciar setup estrutural do pnpm workspace.
