# Próxima Tarefa Prioritária — DigitalHub

## Identificador da Tarefa
**TASK-13: Frontend: Painel Administrativo**

## Objetivo
Implementar o painel administrativo em `apps/web/src/app/admin`:
- **Proteção de Acesso**: Validação de papel `ADMIN` via `useAuth()`. Usuários comuns são redirecionados com aviso.
- **Métricas e Indicadores Básicos**:
  - Total de pedidos, pedidos pagos, faturamento bruto aproximado e quantidade de produtos no catálogo.
- **Gerenciador de Produtos (`/admin`)**:
  - Formulário para cadastrar novos produtos digitais (nome, slug, categoria, preço em Reais com conversão para centavos, URL de capa e nome do arquivo seguro).
  - Listagem dos produtos com status de ativação (`isActive`).

## Arquivos e Módulos Envolvidos
- `apps/web/src/app/admin/page.tsx`

## Pré-requisitos
- TASK-12 concluída (Área do cliente completa).

## Critérios de Conclusão
- Somente administradores acessam a tela `/admin`.
- Cadastro de novo produto digital funcional integrado ao backend (`POST /api/products`).
- Build validado no Next.js 16.
