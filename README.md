# DigitalHub — Plataforma de E-commerce de Produtos Digitais

[![TypeScript 5.9](https://img.shields.io/badge/TypeScript-5.9.3-3178C6.svg?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Next.js 16](https://img.shields.io/badge/Next.js-16.4.6-000000.svg?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![NestJS 10](https://img.shields.io/badge/NestJS-10.4.22-E0234E.svg?style=for-the-badge&logo=nestjs)](https://nestjs.com/)
[![React 19](https://img.shields.io/badge/React-19.3.1-61DAFB.svg?style=for-the-badge&logo=react)](https://react.dev/)
[![Prisma ORM](https://img.shields.io/badge/Prisma-6.19.3-2D3748.svg?style=for-the-badge&logo=prisma)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16_Alpine-4169E1.svg?style=for-the-badge&logo=postgresql)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED.svg?style=for-the-badge&logo=docker)](https://www.docker.com/)
[![Swagger](https://img.shields.io/badge/Swagger-OpenAPI_3-85EA2D.svg?style=for-the-badge&logo=swagger)](https://swagger.io/)
[![Vitest](https://img.shields.io/badge/Vitest-2.1.9-6E9F18.svg?style=for-the-badge&logo=vitest)](https://vitest.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.19-06B6D4.svg?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)

> 🇧🇷 **Português** | 🇺🇸 [**English Version**](README.en.md)

O **DigitalHub** é uma plataforma Full Stack completa, moderna e escalável de comércio eletrônico especializada na venda, processamento de pagamento e entrega protegida de produtos digitais (e-books, videoaulas, templates e recursos de desenvolvimento). O projeto foi concebido e implementado no âmbito do desafio técnico para Desenvolvedor Full Stack Júnior da empresa **Juntos Se Faz**, adotando os princípios de **Clean Architecture**, **Domain-Driven Design (DDD) Pragmático** e **Monólito Modular** em monorepo pnpm.

## 📌 Navegação Rápida

- [📝 Sobre o Projeto](#-sobre-o-projeto)
- [🖼️ Preview](#️-preview)
- [🌐 Deploy da Aplicação / Demonstração Online do Swagger](#-deploy-da-aplicação--demonstração-online-do-swagger)
- [⚡ API Endpoints](#-api-endpoints)
- [✨ Funcionalidades](#-funcionalidades)
- [🛠️ Tecnologias e Ferramentas Utilizadas](#️-tecnologias-e-ferramentas-utilizadas)
- [🏛️ Arquitetura da Solução](#️-arquitetura-da-solução)
- [📁 Estrutura do Repositório](#-estrutura-do-repositório)
- [💡 Decisões Técnicas](#-decisões-técnicas)
- [🤖 Utilização de Inteligência Artificial](#-utilização-de-inteligência-artificial)
- [🚀 Como Executar o Projeto](#-como-executar-o-projeto)

## 📝 Sobre o Projeto

O mercado de infoprodutos e ativos digitais demanda regras de negócio e garantias de segurança muito distintas do comércio tradicional de itens físicos:
- **Produtos Perpétuos**: Um usuário adquire o direito de acesso vitalício ao ativo digital; não há conceito de múltiplas unidades físicas de um mesmo arquivo no carrinho.
- **Proteção Contra Download Indevido**: Os arquivos adquiridos jamais ficam armazenados em pastas públicas acessíveis por URL direta. A liberação de downloads exige autenticação e verificação em tempo real da titularidade da compra.
- **Precisão Financeira Total**: Todos os valores são calculados, persistidos e transacionados estritamente como inteiros em centavos, eliminando inconsistências de arredondamento inerentes a números de ponto flutuante.
- **Integração de Pagamento com Webhook Resiliente**: O ecossistema de checkout suporta PIX (com chave e QR Code dinâmico), Boleto Bancário e Cartão de Crédito, além de simulação interativa de aprovação em sandbox.

## 🖼️ Preview

### Versão Web


<img src="images/preview-web.gif" alt="Demonstração do App Web" />

### Versão Mobile

> Repositório da versão Mobile: [App DigitalHub](https://github.com/ludson96/app-digitalhub)

<img src="images/preview-mobile.gif" alt="Demonstração do App Mobile" width="300"/>

## 🌐 Deploy da Aplicação / Demonstração Online do Swagger

Acesse a aplicação em produção:
👉 **[DigitalHub Live](https://teste-tecnico-juntosefaz.vercel.app/)**

Documentação Local Swagger API:
👉 **[Swagger UI DigitalHub](http://localhost:3333/api/docs)**

## ⚡ API Endpoints

A API expõe uma interface RESTful documentada pelo Swagger/OpenAPI sob o prefixo `/api`:

### 🔐 Autenticação e Usuários
| Método | Endpoint | Descrição | Acesso |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Cria uma nova conta de usuário (`CUSTOMER`) | Público |
| `POST` | `/api/auth/login` | Autentica o usuário e emite o token Bearer JWT | Público |
| `GET` | `/api/auth/me` | Obtém o perfil e as permissões do usuário logado | Autenticado |

### 📦 Catálogo de Produtos e Categorias
| Método | Endpoint | Descrição | Acesso |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/categories` | Lista todas as categorias de produtos ativas | Público |
| `POST` | `/api/categories` | Cadastra uma nova categoria | Administrador |
| `GET` | `/api/products` | Lista catálogo com busca textual e paginação | Público |
| `GET` | `/api/products/:slug` | Detalha um produto digital específico por slug | Público |
| `POST` | `/api/products` | Cadastra novo produto digital (com chave de arquivo) | Administrador |

### 🛒 Carrinho e Pedidos
| Método | Endpoint | Descrição | Acesso |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/cart` | Recupera itens do carrinho do usuário autenticado | Autenticado |
| `POST` | `/api/cart/items` | Adiciona produto ao carrinho (validação de posse e unicidade) | Autenticado |
| `DELETE` | `/api/cart/items/:id` | Remove um item específico do carrinho | Autenticado |
| `POST` | `/api/orders/checkout` | Converte carrinho em pedido (`PENDING`) com snapshot de preço | Autenticado |
| `GET` | `/api/orders` | Lista histórico detalhado de compras do cliente | Autenticado |
| `GET` | `/api/orders/:id` | Detalha um pedido específico e seus itens | Autenticado |

### 💳 Pagamentos e Webhooks
| Método | Endpoint | Descrição | Acesso |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/payments/initiate` | Inicia cobrança (PIX, Boleto ou Cartão) via Gateway Adapter | Autenticado |
| `GET` | `/api/payments/:id/status`| Consulta o status atualizado do pagamento | Autenticado |
| `POST` | `/api/payments/webhook` | Recebe notificações de status do Gateway e libera acessos | Público / Gateway |

### 📥 Downloads Seguros
| Método | Endpoint | Descrição | Acesso |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/downloads/my-products` | Lista produtos adquiridos disponíveis para download | Autenticado |
| `GET` | `/api/downloads/:productId` | Realiza o download do arquivo via streaming protegido | Autenticado |

## ✨ Funcionalidades

### Experiência do Cliente
- **Vitrine e Busca em Tempo Real**: Catálogo interativo com paginação, filtro simultâneo por categorias e campo de busca por título ou descrição.
- **Página Rica de Produto**: Informações detalhadas do infoproduto, preço formatado em Reais, benefícios e botão direto de compra.
- **Carrinho com Validação de Ativo Perpétuo**: Bloqueio de duplicidade de produtos no carrinho e verificação para impedir que o cliente compre um produto que já possui em sua conta.
- **Checkout Dinâmico Multimeios**:
  - **PIX**: Geração de chave simulada e renderização de QR Code pronto para leitura.
  - **Boleto Bancário**: Geração de código de barras digitável com vencimento automático.
  - **Cartão de Crédito**: Formulário com validações de número, titular, data de expiração e CVV.
  - **Simulador Sandbox**: Botão de aprovação instantânea no ambiente de testes para demonstração em tempo real.
- **Polling Reativo de Pagamento**: Verificação automática a cada 3 segundos do status do pedido, redirecionando o usuário assim que o pagamento é compensado.
- **Central de Downloads Segura**: Painel `/my-downloads` onde o cliente visualiza seus infoprodutos comprados e baixa arquivos reais via streaming binário direto do storage local/privado.
- **Histórico de Pedidos**: Listagem completa de pedidos anteriores com badges de status (`PENDING`, `PAID`, `CANCELLED`, `FAILED`) e atalho de quitação para pedidos pendentes.

### Experiência do Administrador
- **Proteção RBAC Baseada em Roles**: Validação tanto no backend (`RolesGuard`) quanto no frontend (`useAuth`) garantindo que apenas usuários com `Role.ADMIN` acessem áreas sensíveis.
- **Dashboard de Métricas**: Indicadores visuais de volume de produtos cadastrados, categorias ativas, status operacional do gateway de pagamento e integridade do storage de arquivos.
- **Cadastro de Produtos com Conversão em Centavos**: Formulário administrativo que recebe o valor em reais (ex: `49,90`), converte de maneira segura para centavos inteiros (`4990`), gera slug amigável e associa a chave privada do arquivo para entrega.
- **Listagem e Gestão Rápida**: Tabela de produtos com links de navegação para a visualização pública.

## 🛠️ Tecnologias e Ferramentas Utilizadas

| Camada / Finalidade | Tecnologia | Descrição |
| :--- | :--- | :--- |
| **Linguagem Principal** | **TypeScript 5.9** | Tipagem estática em 100% dos pacotes do monorepo |
| **Frontend Framework** | **Next.js 16.4 (App Router)** | Renderização híbrida (Server/Client Components) e compilação otimizada |
| **Biblioteca de Interface** | **React 19.3** | Interfaces funcionais declarativas com hooks modernos |
| **Design System & Estilização** | **Tailwind CSS 3.4 & shadcn/ui** | Design moderno, responsivo e baseado em utilitários com suporte a temas |
| **Ícones Vetoriais** | **Lucide React** | Conjunto completo de ícones leves para e-commerce |
| **Backend Framework** | **NestJS 10.4** | Arquitetura modular corporativa com injeção de dependências robusta |
| **Mapeamento Objeto-Relacional** | **Prisma ORM 6.19** | Modelagem declarativa tipada, migrações automatizadas e geração de cliente |
| **Banco de Dados** | **PostgreSQL 16 Alpine** | Banco relacional robusto executado via contêiner Docker isolado |
| **Autenticação & Segurança** | **Passport JWT & bcryptjs** | Emissão de tokens Bearer JWT assinados, hash seguro de senhas e Helmet HTTP |
| **Validação de Dados** | **class-validator & Zod** | Validação em duas camadas: DTOs no backend e schemas reativos no frontend |
| **Documentação da API** | **Swagger UI / OpenAPI 3** | Interface interativa gerada automaticamente disponível em `/api/docs` |
| **Testes Automatizados** | **Vitest 2.1 & Supertest 7.3** | Suítes de testes unitários rápidos e testes de integração HTTP completos |
| **Transpilação de Testes** | **Unplugin SWC** | Suporte a Decorator Metadata em testes NestJS sem a sobrecarga do Jest |
| **Containerização** | **Docker & Docker Compose** | Orquestração do banco de dados relacional com checagem de integridade (healthcheck) |
| **Gerenciador de Monorepo** | **pnpm Workspaces 12.23** | Gerenciamento unificado de pacotes, cache distribuído e economia de disco |

## 🏛️ Arquitetura da Solução

O DigitalHub adota uma arquitetura em **Monólito Modular** dividida em camadas segundo os padrões da **Clean Architecture** e do **DDD Pragmático**:

```mermaid
flowchart TD
    subgraph ClientLayer["Camada de Apresentação (Frontend)"]
        UI["Next.js 16 App Router\n(React 19 + Tailwind CSS)"]
        AuthCtx["AuthContext (JWT Token)"]
        CartCtx["CartContext (Sessão & LocalStorage)"]
        UI --> AuthCtx
        UI --> CartCtx
    end

    subgraph APILayer["Backend NestJS (Monólito Modular)"]
        Controllers["Controllers HTTP & DTOs\n(Swagger / OpenAPI 3)"]
        Guards["Guards & Decorators\n(JwtAuthGuard, RolesGuard, @CurrentUser)"]
        
        subgraph CoreDomain["Camada de Aplicação & Domínio (Clean Architecture)"]
            UseCases["Casos de Uso / Services de Domínio\n(Users, Auth, Products, Orders, Payments, Downloads)"]
            Entities["Entidades de Domínio Puras\n(User, Product, Order, Payment, Cart, Access)"]
            Interfaces["Interfaces de Repositórios & Gateways\n(UserRepository, ProductRepository, PaymentGateway)"]
        end

        subgraph InfraLayer["Camada de Infraestrutura"]
            PrismaRepos["Repositórios Concretos Prisma\n(PrismaUserRepository, PrismaOrderRepository)"]
            GatewayAdapter["JuntosSeFazPaymentAdapter\n(PIX QR Code, Boleto, Cartão)"]
            StorageAdapter["LocalFileStorageService\n(Private Storage / Protected Stream)"]
        end
    end

    subgraph DataStorage["Camada de Dados & Persistência"]
        PG[("PostgreSQL 16 Relacional\n(Docker Container)")]
        PrivateFS["Storage Privado de Arquivos\n(/storage/private-products)"]
    end

    UI -- "Requisições HTTP / JSON (Porta 3333)" --> Controllers
    Controllers --> Guards
    Guards --> UseCases
    UseCases --> Entities
    UseCases --> Interfaces
    Interfaces -. Implementado por .-> PrismaRepos
    Interfaces -. Implementado por .-> GatewayAdapter
    Interfaces -. Implementado por .-> StorageAdapter
    PrismaRepos --> PG
    StorageAdapter --> PrivateFS
```

### Regras Arquiteturais Fundamentais
1. **Regra de Dependência Unidirecional**: O domínio não conhece nem importa nenhuma biblioteca de infraestrutura (NestJS, Prisma, Express ou HTTP). O domínio possui isolamento total.
2. **Padrão Adapter para Pagamentos**: A integração financeira é realizada através da interface neutra `PaymentGateway`. O adapter `JuntosSeFazPaymentAdapter` encapsula os detalhes externos, permitindo alternar de provedor sem alterar regras de negócio.
3. **Download via Streaming com Autenticação de Posse**: A entrega do arquivo é feita por streaming HTTP (`StreamableFile`). Antes do envio de qualquer byte, o sistema consulta a tabela `DigitalProductAccess` vinculada ao usuário autenticado.

## 📁 Estrutura do Repositório

```
teste-tecnico-juntosefaz/
├── .ai/                     # Documentação viva do padrão AI Development Continuity (AIDC)
│   ├── DECISIONS.md         # Registro formal de decisões técnicas (ADR-001 a ADR-007)
│   ├── NEXT_TASK.md         # Status atual e próximos passos
│   ├── PLAN.md              # Planejamento completo de tarefas (TASK-01 a TASK-16)
│   └── PROGRESS.md          # Histórico detalhado de progresso e validações
├── apps/
│   ├── api/                 # Aplicação Backend NestJS
│   │   ├── src/
│   │   │   ├── common/      # Guards, filtros globais, decorators e PrismaModule
│   │   │   ├── modules/     # Módulos de domínio com Clean Architecture
│   │   │   │   ├── auth/         # Autenticação, estratégias JWT e DTOs
│   │   │   │   ├── cart/         # Carrinho, regras de item único e DTOs
│   │   │   │   ├── categories/   # Categorias e repositórios
│   │   │   │   ├── downloads/    # Storage privado e streaming seguro
│   │   │   │   ├── orders/       # Pedidos, snapshots de preço e histórico
│   │   │   │   ├── payments/     # Gateways, adapters e webhooks
│   │   │   │   ├── products/     # Catálogo, paginação e cadastro admin
│   │   │   │   └── users/        # Entidades de usuário, use cases e repositórios
│   │   │   ├── main.ts      # Bootstrap da aplicação, Swagger e Pipes globais
│   │   │   └── app.module.ts
│   │   └── test/            # Suítes de testes unitários e de integração HTTP
│   └── web/                 # Aplicação Frontend Next.js 16 (App Router)
│       └── src/
│           ├── app/         # 10 rotas estruturadas (públicas, autenticadas e admin)
│           ├── components/  # Componentes de UI (Navbar, Footer, ProductCard, etc.)
│           ├── contexts/    # Provedores de contexto AuthContext e CartContext
│           └── lib/         # Utilitários de requisição fetch e formatação monetária
├── docs/                    # Documentação do projeto
│   ├── ARCHITECTURE.md      # Detalhamento de arquitetura técnica
│   ├── DEVELOPMENT.md       # Guia de configuração e comandos locais
│   ├── PROJECT.md           # Requisitos de negócio e personas
│   └── AI_USAGE.md          # Registro de transparência de uso de Inteligência Artificial
├── packages/
│   └── shared/              # Biblioteca compartilhada de tipos e enums TypeScript
├── prisma/                  # Persistência de dados
│   ├── schema.prisma        # Modelagem de dados com 10 entidades relacionais
│   ├── migrations/          # Histórico de migrações SQL versionadas
│   └── seed.ts              # Script de população com dados demonstrativos
├── docker-compose.yml       # Orquestração do PostgreSQL
├── pnpm-workspace.yaml      # Configuração do Monorepo pnpm
├── package.json             # Scripts de orquestração do monorepo
├── AGENTS.md                # Diretrizes de desenvolvimento contínuo
├── README.md                # Documentação oficial (Português)
└── README.en.md             # Documentação oficial (English)
```

## 💡 Decisões Técnicas

| ADR | Decisão | Contexto & Justificativa |
| :--- | :--- | :--- |
| **ADR-001** | **Adoção do Padrão AIDC** | Manter o estado do desenvolvimento versionado em arquivos (`.ai/`), garantindo continuidade perfeita sem perda de contexto entre sessões. |
| **ADR-002** | **Monólito Modular em pnpm Workspaces** | Compartilhamento imediato de tipagens de domínio entre frontend e backend com build rápido e sem a sobrecarga operacional de microserviços. |
| **ADR-003** | **Valores Monetários em Centavos Inteiros** | Operações com ponto flutuante em JavaScript (`0.1 + 0.2 !== 0.3`) provocam erros de caixa. Todos os preços são inteiros (ex: R$ 49,90 = `4990`). |
| **ADR-004** | **Padrão Adapter para o Gateway de Pagamento** | A interface `PaymentGateway` isola a regra de checkout da implementação concreta `JuntosSeFazPaymentAdapter`, permitindo plugar novos gateways sem refatorar o domínio. |
| **ADR-005** | **Frontend em Next.js 16 com App Router** | Adoção da versão mais recente do Next.js e React 19 para usufruir de streaming SSR, Server Components eficientes e compilação ágil. |
| **ADR-006** | **Clean Architecture & DDD Pragmático** | Separação das camadas de domínio, aplicação, infraestrutura e apresentação com domínio agnóstico a frameworks e banco de dados. |
| **ADR-007** | **Testes com Vitest e Unplugin-SWC** | Substituição do Jest pelo Vitest combinado ao SWC para suportar metadados de decoradores do NestJS e executar suítes de integração com Supertest em milissegundos. |

## 🤖 Utilização de Inteligência Artificial

Em estrita conformidade com a **Seção 8 do Edital do Desafio Técnico**, este projeto adotou ferramentas de inteligência artificial generativa como suporte acelerador de produtividade, mantendo controle, revisão de arquitetura e validação humana contínua em 100% das etapas.

### 1. Ferramentas Utilizadas
- **Antigravity (Google DeepMind)**: Assistente avançado de engenharia de software baseado em agentes de contexto contínuo.

### 2. Em Quais Etapas Foi Utilizada
1. **Planejamento & Estruturação Arquitetural**: Definição da divisão do monorepo (`pnpm workspaces`), elaboração dos diagramas conceituais da Clean Architecture e especificação do protocolo **AIDC (AI Development Continuity)** versionado em `.ai/`.
2. **Modelagem de Dados**: Esboço do schema relacional do Prisma ORM (`prisma/schema.prisma`), mapeamento dos enums de status e geração de seeds demonstrativas.
3. **Desenvolvimento de Módulos Core do Backend**: Geração inicial de boilerplate de controllers, DTOs com validações `class-validator`, serviços de domínio desacoplados e implementação do adapter de pagamento (`JuntosSeFazPaymentAdapter`).
4. **Construção de Telas e Componentes do Frontend**: Implementação de telas com Next.js 16 (App Router), estilização com Tailwind CSS, estruturação dos contextos reativos (`AuthContext` e `CartContext`) e componentes de feedback visual (modal de aviso do Render com *backdrop blur*, dropdown de categorias e checkout com QR Code PIX).
5. **Criação de Testes Automatizados**: Estruturação de suítes de testes unitários e de integração HTTP usando Vitest e Supertest.
6. **Documentação Técnica**: Geração estruturada de diagramas Mermaid, documentação Swagger/OpenAPI e READMEs bilíngues.

### 3. Finalidade da Utilização
- **Eliminação de Código Boilerplate**: Acelerar a criação de entidades, DTOs, interfaces e tipagens TypeScript repetitivas.
- **Rigor Arquitetural e Consistência**: Garantir que as regras de negócio (isolamento de domínio, precisão financeira em centavos e proteção contra download indevido) fossem mantidas consistentemente em todos os módulos.
- **Produtividade no Ciclo de Feedback**: Automação na detecção de incompatibilidades de tipos e correção ágil de problemas em compilações (ex: adaptação de `useSearchParams` para fronteira de `<Suspense>` no Next.js).

### 4. Como o Código Foi Revisado, Validado e Testado pelo Candidato
- **Inspeção de Código Linha a Linha**: Todo arquivo gerado ou modificado passou por análise crítica para garantir aderência aos princípios SOLID, Clean Architecture e regras de segurança (ausência de chaves de API fixas, validação de inputs e higienização).
- **Validação de Compilação e Tipagem Estrita**: Execução contínua de checagem de tipos estáticos (`tsc --noEmit`) tanto no backend NestJS quanto no frontend Next.js 16 com React 19.
- **Execução Real de Testes Automatizados**: Suítes de testes unitários e testes de integração de API foram executados e validados contra os endpoints reais do sistema.
- **Testes Manuais de Ponta a Ponta**: Validação interativa dos fluxos de navegação no navegador: registro de conta com nome, login com JWT, catálogo com busca e filtros, adição ao carrinho com trava de unicidade, checkout simulado (PIX, Boleto e Cartão) e download autenticado de arquivos via streaming.

> Para detalhes cronológicos por fase e commit, consulte o documento completo em **[docs/AI_USAGE.md](docs/AI_USAGE.md)**.

## 🚀 Como Executar o Projeto

### Pré-requisitos
- **Node.js** >= 20.x
- **pnpm** >= 9.x ou 12.x
- **Docker & Docker Compose**

### 1. Clonar o Repositório e Instalar Dependências
```bash
git clone https://github.com/ludson96/teste-tecnico-juntosefaz.git
cd teste-tecnico-juntosefaz

# Instala todas as dependências do monorepo
pnpm install
```

### 2. Configurar Variáveis de Ambiente
Copie o arquivo de exemplo para a raiz e para a API:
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

### 4. Executar Migrações do Prisma e Popular Dados (Seed)
```bash
# Executa as migrations do Prisma
pnpm run db:migrate --name init

# Popula o banco com categorias, produtos e contas de teste
pnpm run db:seed
```

### 5. Iniciar a Aplicação Completa em Modo de Desenvolvimento
```bash
# Inicia todos os workspaces em paralelo (Backend na porta 3333 e Frontend na porta 4000)
pnpm run dev
```

Endereços de acesso:
- **Frontend (Web)**: [http://localhost:4000](http://localhost:4000)
- **Backend (API)**: [http://localhost:3333/api](http://localhost:3333/api)
- **Documentação Swagger (OpenAPI)**: [http://localhost:3333/api/docs](http://localhost:3333/api/docs)

### 6. Executar os Testes Automatizados
```bash
# Executa todas as 6 suítes de testes unitários e de integração
pnpm run test
```

### 👤 Credenciais de Demonstração (Seed)

| Perfil | E-mail | Senha | Acesso |
|---|---|---|---|
| **Administrador** | `admin@digitalhub.local` | `Admin@123456` | Acesso total e Painel Administrativo em `/admin` |
| **Cliente** | `cliente@digitalhub.local` | `Cliente@123456` | Catálogo, Carrinho, Checkout e `/my-downloads` |

<div align="center">
  Desenvolvido por <strong>Ludson Pereira dos Santos</strong> 🚀<br />
  <a href="https://www.linkedin.com/in/ludson96/">LinkedIn</a> • <a href="https://github.com/ludson96">GitHub</a> • <a href="mailto:ludson_ps27@hotmail.com">E-mail</a>
</div>
