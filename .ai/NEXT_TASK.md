# Próxima Tarefa Prioritária — DigitalHub

## Identificador da Tarefa
**TASK-10: Frontend: Catálogo de Produtos e Detalhes**

## Objetivo
Implementar a vitrine e navegação rica de produtos no frontend Next.js 16:
- **Página de Catálogo (`/catalog` e seção na home)**:
  - Listagem paginada consumindo `GET /api/products`.
  - Barra de busca em tempo real por nome/descrição.
  - Filtro interativo por categorias (`GET /api/categories`).
  - Feedback visual com skeletons de carregamento e estado vazio amigável quando nenhum item for encontrado.
- **Card do Produto**:
  - Exibição de capa, categoria, nome, preço formatado em BRL (`formatCurrency`) e botão de ação rápida ("Adicionar ao Carrinho" / "Ver Detalhes").
- **Página de Detalhes (`/products/[slug]`)**:
  - Exibição completa de descrição, prévia, garantia de entrega imediata e botão de compra.

## Arquivos e Módulos Envolvidos
- `apps/web/src/app/catalog/page.tsx`
- `apps/web/src/app/products/[slug]/page.tsx`
- `apps/web/src/components/product-card.tsx`
- `apps/web/src/components/category-filter.tsx`

## Pré-requisitos
- TASK-09 concluída (Base do Next.js 16, design system e contexts operacionais).

## Critérios de Conclusão
- Vitrine navegável, responsiva e integrada à API.
- Adição de produto ao carrinho diretamente do card.
- Build validado no Next.js 16.
