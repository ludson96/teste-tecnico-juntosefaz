# Arquitetura Técnica — DigitalHub

## 1. Padrão Arquitetural
Adotamos o padrão **Monólito Modular** orientado a domínios e com separação clara de camadas inspirada na **Clean Architecture**:
- **Domain**: Entidades, regras puras de negócio, interfaces de repositórios e gateways.
- **Application**: Casos de uso (Use Cases) orquestrando o fluxo de dados.
- **Infrastructure**: Implementação do Prisma ORM, adaptadores HTTP externos de gateway e armazenamento de arquivos.
- **Presentation**: Controllers REST (NestJS) com DTOs validados via `class-validator` e Swagger.

## 2. Estrutura do Monorepo
Organização gerenciada via `pnpm workspaces`:
- `apps/web`: Aplicação Next.js 16 (App Router, React 19, Tailwind CSS, shadcn/ui).
- `apps/api`: Aplicação NestJS (REST API, Swagger, autenticação e pagamentos).
- `packages/shared`: Tipos TypeScript, Enums, DTOs compartilhados e Schemas Zod.
- `prisma`: Modelagem e migrations centralizadas.

## 3. Modelagem do Banco de Dados (PostgreSQL)
- **User**: Identificação, credenciais criptografadas (`passwordHash`) e role (`CUSTOMER` | `ADMIN`).
- **Category**: Agrupamento temático de produtos digitais.
- **Product**: Detalhes, preço em centavos, status de ativação e `fileKey` seguro.
- **Cart & CartItem**: Persistência do carrinho do usuário.
- **Order & OrderItem**: Snapshot transacional imutável de itens e preços.
- **Payment & PaymentEvent**: Registro de transações, integração com gateway e auditoria de webhooks.
- **DigitalProductAccess**: Tabela de concessão de download seguro associando usuário, produto e pedido aprovado.

## 4. Integração com Gateway de Pagamento
- Padrão **Adapter**: Interface `PaymentGateway` no domínio; implementação concreta `JuntosSeFazPaymentAdapter`.
- Tratamento resiliente a falhas com timeout, logs sanitizados (sem dados de cartão) e idempotência.
- Mapeamento explícito de status externos para os status internos (`PENDING`, `APPROVED`, `DECLINED`, etc.).

## 5. Segurança
- Hash seguro de senhas com bcrypt / Argon2id.
- Tokens JWT de curta duração com refresh tokens seguros ou cookies `HttpOnly`.
- Proteção contra download direto: endpoints autenticados validando propriedade na tabela `DigitalProductAccess`.
- Rate Limiting e Helmet aplicados nos endpoints da API.
