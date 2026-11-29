# Próxima Tarefa Prioritária — DigitalHub

## Identificador da Tarefa
**TASK-11: Frontend: Carrinho e Checkout**

## Objetivo
Implementar o fluxo completo de checkout e finalização de compras em `apps/web`:
- **Página de Autenticação (`/login` e `/register`)**:
  - Formulários validados para permitir login e cadastro rápido de clientes.
- **Página do Carrinho (`/cart`)**:
  - Listagem dos itens adicionados, remoção individual, esvaziamento e cálculo de subtotal/total em centavos.
  - Botão de prosseguir para checkout (criação de pedido via `POST /api/orders/checkout`).
- **Página de Pagamento e Status do Pedido (`/checkout/[orderId]`)**:
  - Seleção do método de pagamento (PIX, Boleto Bancário ou Cartão de Crédito).
  - Exibição de QR Code e chave copia-e-cola para PIX, código de barras para boleto e feedback imediato.
  - Pooling reativo consultando `GET /api/payments/order/:orderId/status` a cada 3s até aprovação.
  - Tela de comemoração de pagamento aprovado com link direto para download do produto adquirido.

## Arquivos e Módulos Envolvidos
- `apps/web/src/app/login/page.tsx`
- `apps/web/src/app/register/page.tsx`
- `apps/web/src/app/cart/page.tsx`
- `apps/web/src/app/checkout/[orderId]/page.tsx`

## Pré-requisitos
- TASK-10 concluída (Catálogo e adição ao carrinho funcionais).

## Critérios de Conclusão
- Fluxo de compra de ponta a ponta: Adicionar ao carrinho -> Checkout -> Pagamento PIX/Boleto -> Confirmação -> Redirecionamento.
- Build validado no Next.js 16.
