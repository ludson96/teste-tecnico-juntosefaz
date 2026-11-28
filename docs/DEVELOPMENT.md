# Guia de Desenvolvimento — DigitalHub

## 1. Pré-requisitos
- Node.js (versão 20 LTS ou superior)
- pnpm (versão 9 ou superior)
- Docker e Docker Compose

## 2. Configuração Inicial
1. Clone o repositório e navegue até a raiz.
2. Copie o arquivo de variáveis de ambiente:
   ```bash
   cp .env.example .env
   ```
3. Instale as dependências com pnpm:
   ```bash
   pnpm install
   ```

## 3. Banco de Dados e Serviços
Inicie o contêiner do PostgreSQL via Docker Compose:
```bash
docker-compose up -d
```

Execute as migrações do banco e seeds demonstrativos:
```bash
pnpm db:migrate
pnpm db:seed
```

## 4. Executando a Aplicação
Execute o backend e o frontend simultaneamente:
```bash
pnpm dev
```
- **Frontend (Web)**: `http://localhost:3000`
- **Backend (API)**: `http://localhost:3333`
- **Documentação Swagger**: `http://localhost:3333/api/docs`

## 5. Execução de Testes
- Testes Unitários: `pnpm test`
- Testes de Integração: `pnpm test:e2e`
