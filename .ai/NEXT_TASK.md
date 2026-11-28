# Próxima Tarefa Prioritária — DigitalHub

## Identificador da Tarefa
**TASK-05: Backend: Catálogo de Produtos e Categorias**

## Objetivo
Implementar os módulos de domínio `products` e `categories` no backend NestJS:
- **Domain**: Entidades `Product` e `Category`, regras de negócio de ativação e contratos `ProductRepository` e `CategoryRepository`.
- **Application**: Casos de uso `ListProductsUseCase` (com busca, filtros por categoria e ordenação), `GetProductBySlugUseCase`, `CreateProductUseCase` e `UpdateProductUseCase`.
- **Infrastructure**: Implementação dos repositórios com Prisma.
- **Presentation**: `ProductsController` (público e com endpoints administrativos protegidos por `RolesGuard(ADMIN)`) e `CategoriesController`.

## Arquivos e Módulos Envolvidos
- `apps/api/src/modules/products/*`
- `apps/api/src/modules/categories/*`
- `apps/api/src/app.module.ts`

## Pré-requisitos
- TASK-04 concluída (Autenticação e guardas de autorização operacionais).

## Critérios de Conclusão
- Endpoints de listagem pública com paginação, filtros e busca.
- Endpoints de criação/edição restritos a administradores.
- Testes unitários de use cases validados no Vitest.
