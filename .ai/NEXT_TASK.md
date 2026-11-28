# Próxima Tarefa Prioritária — DigitalHub

## Identificador da Tarefa
**TASK-03: Configuração do Prisma ORM e Modelagem do Banco de Dados**

## Objetivo
Criar o schema Prisma (`prisma/schema.prisma`) contemplando todas as entidades do domínio (`User`, `Category`, `Product`, `Cart`, `CartItem`, `Order`, `OrderItem`, `Payment`, `PaymentEvent`, `DigitalProductAccess`) com valores inteiros em centavos, integridade referencial, e scripts de migração/seed.

## Arquivos e Módulos Envolvidos
- `prisma/schema.prisma`
- `prisma/seed.ts`
- `package.json` (raiz e scripts)
- `.env`

## Pré-requisitos
- TASK-02 concluída (Monorepo estruturado).

## Critérios de Conclusão
- Arquivo `schema.prisma` modelado com relações, restrições e enums.
- Script de seed inicial com usuário admin padrão e produtos digitais demonstrativos.
- Compatibilidade validada com PostgreSQL 16.
