# Próxima Tarefa Prioritária — DigitalHub

## Identificador da Tarefa
**TASK-04: Implementação do Módulo de Auth e Usuários no Backend (NestJS)**

## Objetivo
Implementar a estrutura limpa de autenticação e gestão de usuários em `apps/api/src/modules/users` e `auth`, respeitando os círculos da Clean Architecture e DDD pragmático:
- **Domain**: Entidade `User`, value objects e contrato `UserRepository`
- **Application**: Casos de uso `RegisterUserUseCase`, `AuthenticateUserUseCase`, `GetUserProfileUseCase`
- **Infrastructure**: Implementação `PrismaUserRepository`, estratégia JWT e hash seguro com bcrypt
- **Presentation**: `AuthController`, DTOs validados via `class-validator` e documentação Swagger

## Arquivos e Módulos Envolvidos
- `apps/api/src/modules/users/domain/*`
- `apps/api/src/modules/users/application/*`
- `apps/api/src/modules/users/infrastructure/*`
- `apps/api/src/modules/users/presentation/*`
- `apps/api/src/modules/auth/*`
- `apps/api/src/shared/*`

## Pré-requisitos
- TASK-03 concluída (Prisma schema e Prisma Client gerados).

## Critérios de Conclusão
- Casos de uso desacoplados de Prisma/NestJS com testes unitários usando In-Memory repository.
- Endpoints `/api/auth/register` e `/api/auth/login` funcionais e documentados no Swagger.
- Guardas de autorização JWT e roles (`CUSTOMER`, `ADMIN`).
