# Próxima Tarefa Prioritária — DigitalHub

## Identificador da Tarefa
**TASK-09: Frontend: Base e Design System (Next.js 16 & shadcn/ui)**

## Objetivo
Estruturar o projeto frontend em `apps/web`:
- Configurar Tailwind CSS, variáveis de tema (cores modernas, tipografia, dark/light mode compatível).
- Configurar componentes base do shadcn/ui (`Button`, `Input`, `Card`, `Badge`, `Dialog`, `DropdownMenu`).
- Criar cliente HTTP tipado (`api-client.ts`) para integração transparente com o backend `@digitalhub/api`.
- Implementar o Layout global (`Navbar`, `Footer`, indicação visual de itens no carrinho e status de autenticação).

## Arquivos e Módulos Envolvidos
- `apps/web/src/app/layout.tsx`
- `apps/web/src/app/page.tsx`
- `apps/web/src/components/*`
- `apps/web/src/lib/*`
- `apps/web/tailwind.config.ts`

## Pré-requisitos
- TASK-08 concluída (Todo o backend core, auth, catálogo, pagamentos e downloads operante e testado).

## Critérios de Conclusão
- Design system moderno, limpo e responsivo configurado.
- Header com navegação e estado de carrinho visível.
- Configuração de build e dev funcionando no Next.js 16.
