# Visão Geral do Produto — DigitalHub

## 1. Objetivo da Aplicação
Prover uma plataforma e-commerce moderna, robusta e intuitiva para a venda e liberação de produtos digitais, garantindo pagamentos seguros, integridade transacional e excelente experiência de usuário.

## 2. Problema que Pretende Resolver
Criadores e produtores digitais precisam de um meio seguro, veloz e sem atritos para comercializar produtos digitais (e-books, templates, kits de design, cursos) garantindo que o acesso aos arquivos seja liberado imediatamente após a confirmação do pagamento, com prevenção de fraudes e compras duplicadas desnecessárias.

## 3. Público-Alvo
- **Clientes (Consumidores)**: Pessoas interessadas em adquirir e fazer download imediato de materiais digitais.
- **Administradores**: Gestores da loja responsáveis por cadastrar produtos, acompanhar pedidos, analisar faturamento e gerenciar categorias.

## 4. Funcionalidades Principais
### Área Pública e Catálogo
- Exibição de produtos em destaque e lançamentos.
- Busca textual e filtros por categoria.
- Página individual de produto com detalhes, prévias e especificações.

### Autenticação & Autorização
- Cadastro de novos clientes com validação.
- Login com JWT seguro e permissões baseadas em papéis (`CUSTOMER`, `ADMIN`).

### Carrinho e Checkout
- Adição e remoção de itens.
- Cálculo de subtotal e total no backend (em centavos).
- Validação para impedir compras duplicadas de produtos digitais já adquiridos pelo usuário.
- Checkout seguro integrado ao gateway.

### Pagamentos e Pedidos
- Suporte a múltiplos status transacionais (`PENDING`, `APPROVED`, `DECLINED`, `FAILED`, `CANCELLED`, `EXPIRED`).
- Atualização via Webhook ou consulta segura idempotente.
- Armazenamento de histórico imutável de preços (`OrderItem`).

### Área do Cliente e Downloads
- Painel "Minhas Compras" listando pedidos e status.
- Download controlado de arquivos digitais apenas para compras com status `APPROVED`.

### Painel Administrativo
- CRUD de produtos com upload/associação de arquivos digitais e capas.
- CRUD de categorias.
- Visão de pedidos e métricas básicas de vendas.

## 5. Regras de Negócio Fundamentais
1. **Valores Monetários**: O frontend nunca dita preços. O total é sempre calculado no backend baseado no banco. Valores são armazenados como inteiros em centavos.
2. **Produtos Perpétuos**: Um cliente não pode finalizar um pedido contendo um produto digital ao qual ele já possua acesso concedido ativo.
3. **Liberação Condicional**: O acesso ao download só é inserido em `DigitalProductAccess` quando o pagamento for estritamente `APPROVED`.
