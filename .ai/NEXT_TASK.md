# Próxima Tarefa Prioritária — DigitalHub

## Identificador da Tarefa
**TASK-06: Backend: Carrinho e Pedidos**

## Objetivo
Implementar os módulos de domínio `cart` e `orders` no backend NestJS:
- **Domain**: Entidades `Cart`, `CartItem`, `Order`, `OrderItem` e contratos `CartRepository` e `OrderRepository`.
- **Regras de Negócio**:
  - Restrição de produtos digitais perpétuos: verificar se o usuário já possui acesso concedido (`DigitalProductAccess`) antes de adicionar ou fechar pedido.
  - Imutabilidade e snapshot de preços: fixar nome e valor unitário em centavos no `OrderItem`.
  - Recálculo total exclusivamente no backend baseado no banco de dados.
- **Application**: Casos de uso `AddToCartUseCase`, `GetCartUseCase`, `RemoveCartItemUseCase`, `CreateOrderFromCartUseCase`, `GetOrderDetailsUseCase`, `ListUserOrdersUseCase`.
- **Infrastructure**: Implementação com Prisma em transações atômicas (`$transaction`).
- **Presentation**: `CartController` e `OrdersController` protegidos por autenticação JWT e documentados no Swagger.

## Arquivos e Módulos Envolvidos
- `apps/api/src/modules/cart/*`
- `apps/api/src/modules/orders/*`
- `apps/api/src/app.module.ts`

## Pré-requisitos
- TASK-05 concluída (Catálogo de produtos operante).

## Critérios de Conclusão
- Total calculado unicamente no backend e persistido em centavos.
- Usuário impedido de comprar item que já comprou anteriormente.
- Testes unitários com Vitest cobrindo regras de negócio do carrinho e snapshots do pedido.
