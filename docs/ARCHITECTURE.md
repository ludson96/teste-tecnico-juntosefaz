# Arquitetura Técnica — DigitalHub

## 1. Princípios Arquiteturais e Padrão Adotado
Adotamos o padrão **Monólito Modular** aplicando princípios de **Clean Architecture** e **Domain-Driven Design (DDD) de forma pragmática**.

O objetivo primordial é assegurar isolamento de domínios, baixo acoplamento, alta coesão e facilidade de testes, evitando complexidade acidental ou camadas vazias:
- **Domínio Puro (`domain`)**: Entidades, objetos de valor, regras de negócio e contratos de repositório/gateway. Não possui qualquer dependência de NestJS, Prisma, HTTP ou bibliotecas externas de infraestrutura.
- **Aplicação (`application`)**: Casos de uso (Use Cases) e orquestração de fluxos. Depende unicamente de abstrações de domínio (Inversão de Dependência).
- **Infraestrutura (`infrastructure`)**: Implementação técnica de contratos — persistência com Prisma ORM, adaptadores de pagamento e armazenamento de arquivos.
- **Apresentação (`presentation`)**: Controllers REST NestJS, validação com DTOs (`class-validator`) e documentação Swagger.

> [!NOTE]
> Módulos com regras triviais não são forçados a criar todas as subpastas apenas por formalidade; a granularidade acompanha a complexidade do domínio.

## 2. Estrutura do Monorepo e Backend
Organização estruturada via `pnpm workspaces`:
```text
teste-tecnico-juntosefaz/
├── apps/
│   ├── api/
│   │   ├── src/
│   │   │   ├── modules/
│   │   │   │   ├── users/
│   │   │   │   ├── products/
│   │   │   │   ├── categories/
│   │   │   │   ├── cart/
│   │   │   │   ├── orders/
│   │   │   │   ├── payments/
│   │   │   │   └── downloads/
│   │   │   ├── shared/
│   │   │   ├── config/
│   │   │   └── main.ts
│   │   └── package.json
│   │
│   └── web/                     # Next.js 16 (App Router, Tailwind CSS, shadcn/ui)
│       └── ...
│
├── packages/
│   └── shared/                  # Contratos, Enums e Tipos compartilhados
├── docs/
├── .ai/
├── prisma/
├── docker-compose.yml
├── pnpm-workspace.yaml
└── package.json
```

## 3. Regras de Dependência e Integridade
1. **Regra de Dependência Unidirecional**: Camadas internas desconhecem camadas externas (`Domain` <- `Application` <- `Infrastructure` / `Presentation`).
2. **Proibição de Prisma Direto**: Controllers e Casos de Uso nunca acessam o cliente Prisma diretamente; a comunicação é sempre mediada por interfaces de repositório de domínio.
3. **Módulos Independentes**: Proibição estrita de dependências circulares entre módulos.

## 4. Integração de Pagamento Desacoplada
- Interface neutra de domínio `PaymentGateway` pertencente a `modules/payments/domain`.
- Adaptador `JuntosSeFazPaymentAdapter` localizado em `infrastructure/adapters/`.
- Casos de uso manipulam exclusivamente os status internos (`PENDING`, `APPROVED`, `DECLINED`, `FAILED`, `CANCELLED`, `EXPIRED`).
- Valores monetários gerenciados estritamente como inteiros em centavos.
- A troca do gateway no futuro não exige nenhuma alteração nas regras de negócio.

## 5. Estratégia de Testes
- **Unitários**: Testam entidades de domínio e casos de uso usando In-Memory Repositories (sem dependência de banco de dados).
- **Integração**: Testam repositórios Prisma reais contra banco de teste e adaptadores HTTP.
- **E2E**: Cobrem os fluxos completos da API (cadastro, checkout, webhook e downloads).
