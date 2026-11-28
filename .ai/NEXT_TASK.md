# Próxima Tarefa Prioritária — DigitalHub

## Identificador da Tarefa
**TASK-07: Backend: Módulo de Pagamentos (Payment Gateway & Webhook)**

## Objetivo
Implementar a camada de pagamentos em `apps/api/src/modules/payments`:
- **Domain**: Entidade `Payment`, status de pagamento (`PaymentStatus`), eventos transacionais e a interface desacoplada `PaymentGateway`.
- **Infrastructure**: Implementação de `JuntosSeFazPaymentAdapter` compatível com a API de testes do gateway e suporte a mock de ambiente seguro. Repositório `PrismaPaymentRepository`.
- **Application**: Casos de uso `CreatePaymentUseCase`, `GetPaymentStatusUseCase` e `ProcessWebhookUseCase` (com atualização transacional de `Order`, marcação como `PAID` e concessão de acesso digital em `DigitalProductAccess`).
- **Presentation**: `PaymentsController` e `WebhooksController` documentados no Swagger OpenAPI.

## Arquivos e Módulos Envolvidos
- `apps/api/src/modules/payments/*`
- `apps/api/src/modules/orders/*`
- `apps/api/src/app.module.ts`

## Pré-requisitos
- TASK-06 concluída (Criação de pedidos funcional).

## Critérios de Conclusão
- Interface `PaymentGateway` isolada de frameworks no domínio.
- Status do pagamento mapeado de forma idempotente sem regressão de status.
- Concessão de acesso (`DigitalProductAccess`) exclusivamente após transação aprovada.
- Testes unitários com Vitest validando casos de uso de pagamento e webhook.
