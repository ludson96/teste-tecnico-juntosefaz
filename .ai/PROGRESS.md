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
- [x] Frontend: Catálogo de Produtos e Detalhes (`TASK-10`):
  - Componente `ProductCard` com formatação monetária segura em BRL, tags de categoria e adição ao carrinho com feedback de sucesso/erro.
  - Componente `CategoryFilter` com seleção dinâmica e filtro "Todas".
  - Página `/catalog` com busca em tempo real, debounce, skeleton de carregamento e estado vazio amigável.
  - Página dinâmica `/products/[slug]` com visão detalhada, garantias de acesso perpétuo, download imediato e botão de compra direta integrado ao carrinho.
  - Compilação estática e rotas dinâmicas do Next.js 16 validadas com sucesso (`/catalog` e `/products/[slug]`).

## Funcionalidades em Andamento
- [ ] TASK-11: Frontend: Carrinho e Checkout (Página de carrinho `/cart`, checkout com seleção de método PIX/Boleto/Cartão, exibição de QR Code e pooling reativo de status).

## Testes Executados
- Nenhum teste de código executado nesta fase preliminar de planejamento.

## Problemas Conhecidos / Riscos
- A URL pública `https://www.juntosefaz.com.br/gateway/docs` não expõe especificação REST aberta; arquitetura desenhada com Adapter desacoplado permitindo injeção do endpoint ou mock auditável em testes.

## Pendências Técnicas
- Iniciar setup estrutural do pnpm workspace.
