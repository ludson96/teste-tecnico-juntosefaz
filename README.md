# DigitalHub — Plataforma de E-commerce de Produtos Digitais

> Plataforma Full Stack moderna, robusta e escalável para comercialização, pagamento e download seguro de produtos digitais (e-books, templates, cursos e recursos de desenvolvimento).

Projeto desenvolvido no âmbito do desafio técnico de Desenvolvedor Full Stack Júnior da empresa **Juntos Se Faz**.

---

## 🏛️ Arquitetura e Engenharia de Software

O DigitalHub foi estruturado sob os princípios de **Clean Architecture**, **Domain-Driven Design (DDD) Pragmático** e **Monólito Modular**:

```
digitalhub/
├── apps/
│   ├── api/                 # Backend NestJS (Clean Architecture 4 Camadas)
│   │   ├── src/
│   │   │   ├── modules/     # Módulos de domínio desacoplados
│   │   │   │   ├── users/
│   │   │   │   ├── auth/
│   │   │   │   ├── categories/
│   │   │   │   ├── products/
│   │   │   │   ├── cart/
│   │   │   │   ├── orders/
│   │   │   │   ├── payments/
│   │   │   │   └── downloads/
│   │   │   └── common/      # Guards, Decorators, Filters, Prisma
│   │   └── test/            # Suítes de testes unitários e de integração HTTP
│   └── web/                 # Frontend Next.js 16 (App Router + Tailwind + shadcn/ui)
│       └── src/
│           ├── app/         # 10 rotas completas do cliente e admin
│           ├── components/  # Componentes reutilizáveis de UI
│           └── contexts/    # AuthContext (JWT) e CartContext (Local storage)
├── packages/
│   └── shared/              # Types, enums e interfaces comuns compartilhadas
├── prisma/                  # Modelagem relacional e script de seed
├── docs/                    # Documentação técnica e visão do produto
└── .ai/                     # Padrão AI Development Continuity (AIDC)
```

### Regras Arquiteturais Fundamentais:
1. **Isolamento Estrito do Domínio**: As entidades de domínio (`User`, `Product`, `Order`, `Payment`, etc.) e interfaces de repositórios/gateways nunca importam NestJS, Prisma ou bibliotecas HTTP.
2. **Representação Monetária Segura**: Valores monetários são manipulados **estritamente como inteiros em centavos** (ex: R$ 49,90 = `4990`), eliminando erros de ponto flutuante.
3. **Gateway de Pagamento Desacoplado**: O módulo de pagamentos utiliza o padrão **Adapter**, implementando a interface `PaymentGateway`. A integração com o gateway da *Juntos Se Faz* simula PIX (com chave e QR Code), Boleto Bancário e Cartão com ambiente de testes/sandbox.
4. **Proteção e Entrega Segura de Arquivos Digitais**: Produtos digitais não ficam expostos em pastas públicas. O download é realizado via **streaming autenticado (`GET /api/downloads/:productId`)** após conferência de posse (`DigitalProductAccess`).

---

## 🚀 Tecnologias Empregadas

- **Linguagem**: TypeScript 100% (Modo estrito em todos os workspaces)
- **Backend**: NestJS, Node.js, Prisma ORM, PostgreSQL, Passport JWT, bcryptjs, class-validator, Swagger/OpenAPI
- **Frontend**: Next.js 16 (App Router, Server & Client Components), React 19, Tailwind CSS, Lucide Icons, shadcn/ui
- **Testes**: Vitest, Supertest, Unplugin SWC
- **Monorepo & Infraestrutura**: pnpm Workspaces, Docker, Docker Compose

---

## 📋 Pré-requisitos

- **Node.js** >= 20.x
- **pnpm** >= 9.x / 12.x
- **Docker** e **Docker Compose** (para o banco de dados PostgreSQL)

---

## ⚙️ Passo a Passo para Execução Local

### 1. Clonar o Repositório e Instalar Dependências

```bash
git clone https://github.com/seu-usuario/teste-tecnico-juntosefaz.git
cd teste-tecnico-juntosefaz

# Instalar dependências de todos os workspaces
pnpm install
```

### 2. Configurar as Variáveis de Ambiente

Copie o arquivo de exemplo na raiz e nos apps:

```bash
cp .env.example .env
cp .env.example apps/api/.env
```

Configuração padrão de desenvolvimento em `.env`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/digitalhub?schema=public"
JWT_SECRET="supersecretjwtkeyforlocaldevelopmentonlychangeinprod"
PORT=3333
NEXT_PUBLIC_API_URL="http://localhost:3333/api"
```

### 3. Iniciar o Banco de Dados com Docker

```bash
docker compose up -d postgres
```

### 4. Executar Migrações e Popular Dados de Demonstração (Seed)

```bash
# Executa as migrations do Prisma
pnpm exec prisma migrate dev --name init

# Popula o banco com categorias, produtos e usuários de teste
pnpm exec prisma db seed
```

### 5. Iniciar a API Backend (NestJS)

```bash
# Em um terminal:
pnpm --filter @digitalhub/api run dev
```
> A API estará disponível em: `http://localhost:3333/api`  
> A documentação Swagger estará em: `http://localhost:3333/api/docs`

### 6. Iniciar o Frontend (Next.js 16)

```bash
# Em outro terminal:
pnpm --filter @digitalhub/web run dev
```
> O Frontend estará disponível em: `http://localhost:4000`

---

## 👤 Credenciais de Demonstração (Seed)

| Perfil | E-mail | Senha | Permissões |
|---|---|---|---|
| **Administrador** | `admin@digitalhub.com` | `admin123` | Acesso total + Painel `/admin` |
| **Cliente** | `cliente@digitalhub.com` | `cliente123` | Catálogo, Carrinho, Checkout e `/my-downloads` |

---

## 🧪 Suíte de Testes Automatizados

O projeto conta com testes unitários de casos de uso (Clean Architecture) e testes de integração HTTP dos controllers:

```bash
# Executar todos os testes com Vitest
pnpm --filter @digitalhub/api run test

# Executar com relatório de cobertura
pnpm --filter @digitalhub/api run test:cov
```

**Métricas de Testes:**
- **25 testes automatizados** passando em **6 suítes**
- Cobertura completa dos fluxos de Autenticação, Produtos, Carrinho, Pedidos, Pagamento e Downloads protegidos.

---

## 🌐 Rotas e Telas da Aplicação Frontend

| Rota | Descrição | Acesso |
|---|---|---|
| `/` | Landing page com destaque de benefícios e chamadas para ação | Público |
| `/catalog` | Catálogo de produtos com busca em tempo real e filtro por categoria | Público |
| `/products/[slug]` | Página de detalhes do produto digital | Público |
| `/cart` | Carrinho de compras com resumo de valores e validação de item único | Público / Cliente |
| `/checkout/[orderId]` | Tela de pagamento com PIX (QR Code), Boleto e simulador de aprovação Sandbox | Autenticado |
| `/login` e `/register` | Autenticação com persistência de token JWT e redirecionamento | Público |
| `/orders` | Histórico completo de pedidos do cliente com status | Autenticado |
| `/my-downloads` | Central de downloads dos produtos adquiridos com streaming seguro | Autenticado |
| `/admin` | Painel administrativo com métricas do negócio e cadastro de produtos | **Apenas ADMIN** |

---

## 📖 Documentação da API (Swagger / OpenAPI)

Com o backend em execução, acesse `http://localhost:3333/api/docs` para visualizar a documentação interativa com suporte para testes diretos com Bearer JWT.

Endpoints principais:
- `POST /api/auth/register` — Cadastro de novo usuário
- `POST /api/auth/login` — Autenticação e emissão de JWT
- `GET /api/auth/me` — Perfil do usuário logado
- `GET /api/products` — Catálogo paginado com filtros de categoria e busca
- `GET /api/products/:slug` — Detalhes do produto
- `POST /api/products` — Cadastro de novo produto digital (Admin)
- `POST /api/cart/items` — Adicionar produto ao carrinho
- `POST /api/orders/checkout` — Finalizar compra e criar pedido a partir do carrinho
- `POST /api/payments/initiate` — Iniciar transação de pagamento (PIX / Boleto / Cartão)
- `POST /api/payments/webhook` — Webhook do gateway com assinatura para confirmação de pagamento
- `GET /api/downloads/my-products` — Listar produtos adquiridos
- `GET /api/downloads/:productId` — Download seguro de arquivo por streaming

---

## 🤖 Padrão AI Development Continuity (AIDC)

O desenvolvimento deste projeto foi conduzido sob o padrão **AIDC**, mantendo o histórico, arquitetura e decisões versionados diretamente nos repositórios:
- `.ai/PLAN.md`: Planejamento completo de tarefas
- `.ai/PROGRESS.md`: Estado real verificado do desenvolvimento
- `.ai/DECISIONS.md`: Registro de Decisões de Arquitetura (ADRs)
- `.ai/NEXT_TASK.md`: Definição de prioridades
- `docs/AI_USAGE.md`: Registro de transparência de uso de IA
- `AGENTS.md`: Diretrizes e regras de engenharia para agentes de desenvolvimento
