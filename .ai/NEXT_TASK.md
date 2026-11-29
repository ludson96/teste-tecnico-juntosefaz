# Próxima Tarefa Prioritária — DigitalHub

## Identificador da Tarefa
**TASK-12: Frontend: Área do Cliente e Central de Downloads**

## Objetivo
Implementar as áreas autenticadas do cliente em `apps/web`:
- **Página de Downloads (`/my-downloads`)**:
  - Consumo de `GET /api/downloads/my-products` exibindo os produtos digitais adquiridos pelo usuário.
  - Botão de download com disparo seguro para o stream protegido `GET /api/downloads/:productId`.
- **Página de Histórico de Pedidos (`/orders`)**:
  - Listagem de compras anteriores (`GET /api/orders`) com data, valor total formatado e status colorido (`PAID`, `PENDING`, `CANCELLED`).
  - Link direto para a tela de checkout de pedidos que ainda estejam pendentes.

## Arquivos e Módulos Envolvidos
- `apps/web/src/app/my-downloads/page.tsx`
- `apps/web/src/app/orders/page.tsx`

## Pré-requisitos
- TASK-11 concluída (Fluxo de checkout e pagamentos operacionais).

## Critérios de Conclusão
- Cliente consegue baixar seus arquivos adquiridos diretamente pela interface.
- Histórico de pedidos visível com indicação precisa de status.
- Build validado no Next.js 16.
