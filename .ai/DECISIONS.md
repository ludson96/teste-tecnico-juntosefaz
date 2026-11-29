# Registro de Decisões Técnicas (ADR) — DigitalHub

## ADR-001: Adoção do Padrão AI Development Continuity (AIDC)
- **Contexto**: O projeto poderá ser continuado por múltiplos agentes ou desenvolvedores em momentos distintos.
- **Decisão**: Utilizar os arquivos `AGENTS.md`, `docs/*` e `.ai/*` como fonte da verdade compartilhada, sem depender de memória de chat.
- **Consequências**: Facilita a transição, garante padronização e rastreabilidade total do código.

## ADR-002: Arquitetura Monólito Modular com pnpm Workspaces
- **Contexto**: A aplicação necessita de frontend moderno e backend seguro com compartilhamento de tipos e contratos sem complexidade excessiva de microserviços.
- **Decisão**: Adotar Monólito Modular contendo `apps/web` (Next.js 16 com App Router), `apps/api` (NestJS) e `packages/shared` (schemas/types).
- **Consequências**: Alto reaproveitamento de tipagem, compilação consistente e deploy simplificado.

## ADR-005: Utilização da Versão Mais Recente do Next.js (Next.js 16)
- **Contexto**: Inicialmente considerou-se Next.js 14+, porém o projeto deve se beneficiar das melhorias mais recentes de performance, compilador e App Router.
- **Decisão**: Padronizar o frontend em Next.js 16.
- **Consequências**: Aproveitamento das APIs e otimizações mais modernas do ecossistema React/Next.js.

## ADR-006: Adoção de Monólito Modular com Clean Architecture e DDD Pragmático
- **Contexto**: Necessidade de organizar o backend de forma altamente manutenível, testável e escalável, sem incorrer em sobrecarga desnecessária ou microserviços prematuros.
- **Decisão**: 
  - Estruturar o backend por módulos de domínio (`users`, `products`, `categories`, `cart`, `orders`, `payments`, `downloads`).
  - Separar camadas em `domain` (regras puras, interfaces), `application` (use cases), `infrastructure` (Prisma, adapters externos) e `presentation` (NestJS controllers/DTOs).
  - Aplicar pragmatismo: módulos simples não são obrigados a ter camadas vazias ou artificiais.
  - O domínio não depende de NestJS ou Prisma.
- **Consequências**: Testes unitários limpos com repositórios em memória, facilidade de substituição do gateway de pagamentos e isolamento estrito de regras de negócio.

## ADR-003: Representação de Valores Monetários em Centavos Inteiros
- **Contexto**: Operações com ponto flutuante em JavaScript causam imprecisões de arredondamento.
- **Decisão**: Todos os preços e totais no banco e nas camadas de domínio serão representados como inteiros em centavos (ex: R$ 49,90 = 4990).
- **Consequências**: Elimina erros de arredondamento e garante conformidade contábil estrita.

## ADR-004: Padrão Adapter para o Gateway de Pagamento
- **Contexto**: Integração com gateway externo exige resiliência, facilidade de mock em testes e independência do provedor.
- **Decisão**: Criar interface neutra `PaymentGateway` e adaptador concreto `JuntosSeFazPaymentAdapter`.
- **Consequências**: Desacopla o fluxo de pedidos do fornecedor de pagamentos.

## ADR-007: Compilação e Suíte de Testes com Vitest e Unplugin-SWC
- **Contexto**: O NestJS requer metadados de decoradores (`emitDecoratorMetadata`) para injeção de dependências em testes de integração com controllers HTTP.
- **Decisão**: Utilizar `unplugin-swc` integrado ao Vitest para transpilar os módulos preservando a metadata de injeção e executando os testes de integração com Supertest em milissegundos.
- **Consequências**: Testes unitários e de integração executados em uma única ferramenta moderna e ultrarrápida, eliminando a lentidão do Jest tradicional.
