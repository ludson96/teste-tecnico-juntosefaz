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
- [x] Backend Core: Módulo de Usuários e Autenticação estruturado nos 4 círculos da Clean Architecture (`domain`, `application`, `infrastructure`, `presentation`).
- [x] Implementação de `User` (entidade rica de domínio), `UserRepository` interface, `PrismaUserRepository`, `RegisterUserUseCase`, `AuthenticateUserUseCase`, `GetUserProfileUseCase`.
- [x] Implementação de `AuthController` com Swagger OpenAPI, validação DTOs (`class-validator`), tokens JWT assinados e `RolesGuard` (`CUSTOMER` / `ADMIN`).
- [x] Testes unitários com Vitest executados com sucesso (100% dos 4 testes de caso de uso passando com repositório em memória).

## Funcionalidades em Andamento
- [ ] TASK-05: Backend: Catálogo de Produtos e Categorias (CRUD administrativo, listagem pública, paginação e filtros).

## Testes Executados
- Nenhum teste de código executado nesta fase preliminar de planejamento.

## Problemas Conhecidos / Riscos
- A URL pública `https://www.juntosefaz.com.br/gateway/docs` não expõe especificação REST aberta; arquitetura desenhada com Adapter desacoplado permitindo injeção do endpoint ou mock auditável em testes.

## Pendências Técnicas
- Iniciar setup estrutural do pnpm workspace.
