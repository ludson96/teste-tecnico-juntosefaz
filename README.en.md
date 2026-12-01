# DigitalHub — Digital Products E-commerce Platform

[![TypeScript 5.9](https://img.shields.io/badge/TypeScript-5.9.3-3178C6.svg?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Next.js 16](https://img.shields.io/badge/Next.js-16.4.6-000000.svg?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![NestJS 10](https://img.shields.io/badge/NestJS-10.4.22-E0234E.svg?style=for-the-badge&logo=nestjs)](https://nestjs.com/)
[![React 19](https://img.shields.io/badge/React-19.3.1-61DAFB.svg?style=for-the-badge&logo=react)](https://react.dev/)
[![Prisma ORM](https://img.shields.io/badge/Prisma-6.19.3-2D3748.svg?style=for-the-badge&logo=prisma)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16_Alpine-4169E1.svg?style=for-the-badge&logo=postgresql)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED.svg?style=for-the-badge&logo=docker)](https://www.docker.com/)
[![Swagger](https://img.shields.io/badge/Swagger-OpenAPI_3-85EA2D.svg?style=for-the-badge&logo=swagger)](https://swagger.io/)
[![Vitest](https://img.shields.io/badge/Vitest-2.1.9-6E9F18.svg?style=for-the-badge&logo=vitest)](https://vitest.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.19-06B6D4.svg?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)

> 🇧🇷 [**Português**](README.md) | 🇺🇸 **English Version**

**DigitalHub** is a complete, modern, and scalable Full Stack e-commerce platform specialized in selling, payment processing, and secure protected delivery of digital products (e-books, video courses, design templates, and developer assets). Built as part of the Full Stack Junior technical challenge for **Juntos Se Faz**, it strictly follows **Clean Architecture**, **Pragmatic Domain-Driven Design (DDD)**, and **Modular Monolith** patterns within a pnpm monorepo.

## 📌 Quick Navigation

- [📝 About the Project](#-about-the-project)
- [🖼️ Preview](#️-preview)
- [🌐 Live Deployment / Online Swagger Demonstration](#-live-deployment--online-swagger-demonstration)
- [⚡ API Endpoints](#-api-endpoints)
- [✨ Features](#-features)
- [🛠️ Technologies and Tools Used](#️-technologies-and-tools-used)
- [🏛️ Solution Architecture](#️-solution-architecture)
- [📁 Repository Structure](#-repository-structure)
- [💡 Technical Decisions](#-technical-decisions)
- [🤖 Artificial Intelligence Usage](#-artificial-intelligence-usage)
- [🚀 How to Run the Project](#-how-to-run-the-project)

## 📝 About the Project

The digital goods and infoproducts ecosystem requires unique business logic and security guarantees compared to traditional physical goods e-commerce:
- **Perpetual Assets**: Customers purchase lifetime access rights to a digital asset; multiple physical quantities of the same digital file in a cart make no conceptual sense.
- **Unauthorized Download Prevention**: Purchased assets are never placed in public web-accessible directories. Download delivery requires strict authentication and real-time ownership validation.
- **Absolute Financial Precision**: Monetary values are computed, stored, and transacted strictly as integers in cents, eliminating floating-point rounding errors.
- **Resilient Webhook-Driven Payment Gateway**: The checkout module supports PIX (with keys and dynamic QR Codes), Bank Slips (Boleto Bancário), and Credit Cards, along with an interactive sandbox approval simulator.

## 🖼️ Preview

### Web Version


<img src="images/preview-web.gif" alt="Web App Demonstration" />

### Mobile Version

> Mobile version repository: [App DigitalHub](https://github.com/ludson96/app-digitalhub)

<img src="images/preview-mobile.gif" alt="Mobile App Demonstration" width="300"/>

## 🌐 Live Deployment / Online Swagger Demonstration

Access the application in production:
👉 **[DigitalHub Live](https://teste-tecnico-juntosefaz.vercel.app/)**

Local Swagger API Documentation:
👉 **[Swagger UI DigitalHub](http://localhost:3333/api/docs)**

## ⚡ API Endpoints

The API exposes a RESTful interface documented with Swagger/OpenAPI under the `/api` prefix:

### 🔐 Authentication & Users
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new customer user account (`CUSTOMER`) | Public |
| `POST` | `/api/auth/login` | Authenticate user credentials and return Bearer JWT | Public |
| `GET` | `/api/auth/me` | Fetch authenticated user profile and roles | Authenticated |

### 📦 Product Catalog & Categories
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/categories` | Retrieve all active product categories | Public |
| `POST` | `/api/categories` | Create a new product category | Administrator |
| `GET` | `/api/products` | Query paginated catalog with text search and category filter | Public |
| `GET` | `/api/products/:slug` | Retrieve detailed product information by slug | Public |
| `POST` | `/api/products` | Create a new digital product with private file key | Administrator |

### 🛒 Cart & Orders
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/cart` | Get active cart items for authenticated user | Authenticated |
| `POST` | `/api/cart/items` | Add product to cart (enforces single-item and ownership rules) | Authenticated |
| `DELETE` | `/api/cart/items/:id` | Remove an item from the cart | Authenticated |
| `POST` | `/api/orders/checkout` | Convert cart into a `PENDING` order with price snapshots | Authenticated |
| `GET` | `/api/orders` | List order history for customer | Authenticated |
| `GET` | `/api/orders/:id` | Retrieve single order details with item breakdowns | Authenticated |

### 💳 Payments & Webhooks
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/payments/initiate` | Initiate payment transaction (PIX, Boleto, Card) | Authenticated |
| `GET` | `/api/payments/:id/status`| Poll updated payment status | Authenticated |
| `POST` | `/api/payments/webhook` | Receive payment gateway webhook events and grant access | Public / Gateway |

### 📥 Secure Downloads
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/downloads/my-products` | List all purchased products eligible for download | Authenticated |
| `GET` | `/api/downloads/:productId` | Download protected file via authenticated binary stream | Authenticated |

## ✨ Features

### Customer Experience
- **Real-Time Product Catalog**: Interactive catalog with pagination, concurrent category filtering, and real-time text search by title or description.
- **Rich Product Detail Pages**: Complete information about digital goods, formatted pricing, feature bullet points, and direct checkout CTA.
- **Perpetual Asset Cart Validation**: Built-in guard preventing duplicate cart items and prohibiting customers from purchasing products they already own.
- **Dynamic Multi-Method Checkout**:
  - **PIX**: Key generation with scannable QR Code display.
  - **Bank Slip (Boleto Bancário)**: Digitable barcode representation with due date.
  - **Credit Card**: Validated form with cardholder, card number, expiration, and CVV checks.
  - **Sandbox Simulation**: Instant test approval button for live demonstration and evaluator testing.
- **Reactive Payment Polling**: Automatic 3-second status checks redirecting the customer immediately upon payment confirmation.
- **Secure Download Central**: Dedicated `/my-downloads` portal where customers download authentic files via protected binary streams.
- **Order History**: Complete log of previous transactions with status badges (`PENDING`, `PAID`, `CANCELLED`, `FAILED`) and payment shortcuts for pending invoices.

### Administrator Experience
- **Role-Based Access Control (RBAC)**: Dual-layer enforcement on backend (`RolesGuard`) and frontend (`useAuth`) restricting management features to `Role.ADMIN`.
- **Metrics Dashboard**: Visual counters for active products, categories, payment gateway status, and file storage integrity.
- **Product Creation with Safe Cents Conversion**: Administrative form converting BRL inputs (e.g., `49.90`) into integer cents (`4990`), generating slugs, and binding private file keys.
- **Catalog Management Table**: Quick view of all assets with direct links to live store pages.

## 🛠️ Technologies and Tools Used

| Layer / Purpose | Technology | Description |
| :--- | :--- | :--- |
| **Primary Language** | **TypeScript 5.9** | Strict static typing across 100% of the monorepo packages |
| **Frontend Framework** | **Next.js 16.4 (App Router)** | Hybrid rendering (Server and Client Components) with optimized compilation |
| **UI Library** | **React 19.3** | Modern declarative functional user interfaces |
| **Design System & Styling** | **Tailwind CSS 3.4 & shadcn/ui** | Responsive, utility-first design system with theme tokens |
| **Vector Icons** | **Lucide React** | Lightweight, clean iconography set for web applications |
| **Backend Framework** | **NestJS 10.4** | Enterprise-grade modular framework with robust dependency injection |
| **Object-Relational Mapping** | **Prisma ORM 6.19** | Type-safe declarative schema modeling, migrations, and client generation |
| **Database** | **PostgreSQL 16 Alpine** | Robust relational database running in an isolated Docker container |
| **Authentication & Security** | **Passport JWT & bcryptjs** | Signed Bearer JWT issuance, secure password hashing, and Helmet headers |
| **Data Validation** | **class-validator & Zod** | Two-tier validation: backend DTO pipes and reactive client schemas |
| **API Documentation** | **Swagger UI / OpenAPI 3** | Auto-generated interactive documentation available at `/api/docs` |
| **Automated Testing** | **Vitest 2.1 & Supertest 7.3** | Lightning-fast unit test suites and comprehensive HTTP integration tests |
| **Test Transpilation** | **Unplugin SWC** | Decorator Metadata support for NestJS tests without Jest overhead |
| **Containerization** | **Docker & Docker Compose** | Relational database orchestration with automated healthchecks |
| **Monorepo Manager** | **pnpm Workspaces 12.23** | Unified package management, workspace linking, and shared caching |

## 🏛️ Solution Architecture

DigitalHub follows a **Modular Monolith** architecture organized according to **Clean Architecture** and **Pragmatic DDD** principles:

```mermaid
flowchart TD
    subgraph ClientLayer["Presentation Layer (Frontend)"]
        UI["Next.js 16 App Router\n(React 19 + Tailwind CSS)"]
        AuthCtx["AuthContext (JWT Token)"]
        CartCtx["CartContext (Session & LocalStorage)"]
        UI --> AuthCtx
        UI --> CartCtx
    end

    subgraph APILayer["Backend NestJS (Modular Monolith)"]
        Controllers["HTTP Controllers & DTOs\n(Swagger / OpenAPI 3)"]
        Guards["Guards & Decorators\n(JwtAuthGuard, RolesGuard, @CurrentUser)"]
        
        subgraph CoreDomain["Application & Domain Layer (Clean Architecture)"]
            UseCases["Use Cases / Domain Services\n(Users, Auth, Products, Orders, Payments, Downloads)"]
            Entities["Pure Domain Entities\n(User, Product, Order, Payment, Cart, Access)"]
            Interfaces["Repository & Gateway Interfaces\n(UserRepository, ProductRepository, PaymentGateway)"]
        end

        subgraph InfraLayer["Infrastructure Layer"]
            PrismaRepos["Concrete Prisma Repositories\n(PrismaUserRepository, PrismaOrderRepository)"]
            GatewayAdapter["JuntosSeFazPaymentAdapter\n(PIX QR Code, Boleto, Credit Card)"]
            StorageAdapter["LocalFileStorageService\n(Private Storage / Protected Stream)"]
        end
    end

    subgraph DataStorage["Data & Persistence Layer"]
        PG[("PostgreSQL 16 Relational\n(Docker Container)")]
        PrivateFS["Private File Storage\n(/storage/private-products)"]
    end

    UI -- "HTTP / JSON Requests (Port 3333)" --> Controllers
    Controllers --> Guards
    Guards --> UseCases
    UseCases --> Entities
    UseCases --> Interfaces
    Interfaces -. Implemented by .-> PrismaRepos
    Interfaces -. Implemented by .-> GatewayAdapter
    Interfaces -. Implemented by .-> StorageAdapter
    PrismaRepos --> PG
    StorageAdapter --> PrivateFS
```

### Key Architectural Guidelines
1. **Unidirectional Dependency Rule**: The domain layer has zero dependencies on infrastructure libraries (NestJS, Prisma, Express, or HTTP).
2. **Adapter Pattern for Payments**: Financial processing is abstracted behind the `PaymentGateway` interface. The `JuntosSeFazPaymentAdapter` isolates third-party communication, enabling provider changes with zero domain changes.
3. **Ownership-Gated Binary Streaming**: File delivery uses HTTP binary streams (`StreamableFile`). The system validates active purchase records in `DigitalProductAccess` before serving any data bytes.

## 📁 Repository Structure

```
teste-tecnico-juntosefaz/
├── .ai/                     # Living AI Development Continuity (AIDC) documentation
│   ├── DECISIONS.md         # Formal technical decisions records (ADR-001 to ADR-007)
│   ├── NEXT_TASK.md         # Current status and future evolutionary steps
│   ├── PLAN.md              # Full roadmap task list (TASK-01 to TASK-16)
│   └── PROGRESS.md          # Real verified progress and milestone tracking
├── apps/
│   ├── api/                 # NestJS Backend Application
│   │   ├── src/
│   │   │   ├── common/      # Guards, global exception filters, decorators, Prisma
│   │   │   ├── modules/     # Domain modules under Clean Architecture
│   │   │   │   ├── auth/         # JWT authentication, strategies, and DTOs
│   │   │   │   ├── cart/         # Shopping cart, single-item rules, and DTOs
│   │   │   │   ├── categories/   # Categories and repository interfaces
│   │   │   │   ├── downloads/    # Private storage service and binary stream controller
│   │   │   │   ├── orders/       # Orders, price snapshotting, and transaction records
│   │   │   │   ├── payments/     # Gateways, adapters, and webhook handlers
│   │   │   │   ├── products/     # Product catalog, search, and admin endpoints
│   │   │   │   └── users/        # User entities, password hashing, and repositories
│   │   │   ├── main.ts      # Bootstrap setup, Swagger builder, and global pipes
│   │   │   └── app.module.ts
│   │   └── test/            # Unit test and Supertest integration test suites
│   └── web/                 # Next.js 16 Frontend Application (App Router)
│       └── src/
│           ├── app/         # 10 full application routes
│           ├── components/  # Reusable UI components (Navbar, Footer, ProductCard, etc.)
│           ├── contexts/    # React context providers for Auth and Cart
│           └── lib/         # API fetch utilities and currency formatting
├── docs/                    # Architectural and functional project documentation
│   ├── ARCHITECTURE.md      # Detailed technical architecture
│   ├── DEVELOPMENT.md       # Development setup and local command reference
│   ├── PROJECT.md           # Business requirements and user personas
│   └── AI_USAGE.md          # AI usage transparency register
├── packages/
│   └── shared/              # Shared TypeScript contracts, enums, and types
├── prisma/                  # Relational database persistence
│   ├── schema.prisma        # Database model defining 10 related entities
│   ├── migrations/          # SQL migrations history
│   └── seed.ts              # Demo seed script for categories, products, and users
├── docker-compose.yml       # PostgreSQL database container orchestration
├── pnpm-workspace.yaml      # Monorepo workspace configuration
├── package.json             # Root monorepo scripts
├── AGENTS.md                # AI engineering continuity standard
├── README.md                # Official project documentation (Portuguese)
└── README.en.md             # Official project documentation (English)
```

## 💡 Technical Decisions

| ADR | Decision | Context & Justification |
| :--- | :--- | :--- |
| **ADR-001** | **AIDC Standard Adoption** | Maintain development progress versioned in `.ai/` markdown files, ensuring flawless continuity between sessions. |
| **ADR-002** | **Modular Monolith with pnpm Workspaces** | Share TypeScript contracts instantly between frontend and backend while avoiding microservice latency and overhead. |
| **ADR-003** | **Monetary Values in Integer Cents** | JavaScript floating-point arithmetic (`0.1 + 0.2 !== 0.3`) causes billing bugs. All prices are stored as integer cents (e.g., R$ 49.90 = `4990`). |
| **ADR-004** | **Payment Gateway Adapter Pattern** | Decouple order processing from payment providers via the `PaymentGateway` interface, simplifying testing and future provider switches. |
| **ADR-005** | **Next.js 16 with App Router** | Adopt the latest Next.js and React 19 releases for modern streaming SSR, Server Components, and optimized rendering. |
| **ADR-006** | **Clean Architecture & Pragmatic DDD** | Strict separation of domain, application, infrastructure, and presentation layers with framework-agnostic business rules. |
| **ADR-007** | **Vitest & Unplugin-SWC Test Runner** | Replace Jest with Vitest + SWC to support NestJS Decorator Metadata and run Supertest suites in milliseconds. |

## 🤖 Artificial Intelligence Usage

In strict compliance with **Section 8 of the Technical Challenge Guidelines**, this project utilized generative AI tools as productivity accelerators while maintaining 100% human-in-the-loop oversight, architecture validation, and code review across all development stages.

### 1. Tools Used
- **Antigravity (Google DeepMind)**: Advanced agentic software engineering assistant with continuous contextual memory.

### 2. Development Stages Where AI Was Applied
1. **Planning & Architectural Scaffolding**: Monorepo structuring (`pnpm workspaces`), conceptual Clean Architecture design, and defining the **AIDC (AI Development Continuity)** pattern in `.ai/`.
2. **Data Modeling**: Drafting the Prisma ORM relational schema (`prisma/schema.prisma`), status enum definitions, and demonstrative seed script generation.
3. **Core Backend Modules Development**: Initial boilerplate generation for controllers, DTOs with `class-validator` decorators, decoupled domain services, and the payment adapter (`JuntosSeFazPaymentAdapter`).
4. **Frontend Screens & UI Components**: Building responsive pages with Next.js 16 (App Router), styling with Tailwind CSS, state contexts (`AuthContext` and `CartContext`), and interactive components (Render cold-start notice modal with *backdrop blur*, categories dropdown, and PIX dynamic QR Code checkout).
5. **Automated Testing**: Structuring unit and HTTP integration test suites using Vitest and Supertest.
6. **Technical Documentation**: Generating structured Mermaid architecture diagrams, OpenAPI/Swagger specifications, and bilingual READMEs.

### 3. Purpose of Using AI Tools
- **Boilerplate Reduction**: Accelerating the creation of repetitive entities, DTOs, interfaces, and TypeScript type signatures.
- **Architectural Rigor & Consistency**: Ensuring business invariants (strict domain decoupling, cent-based integer monetary precision, and protected streaming downloads) remained consistent across all modules.
- **Fast Feedback Loop**: Quickly diagnosing and resolving compilation or type errors (e.g., wrapping `useSearchParams` in `<Suspense>` boundaries for Next.js static prerendering).

### 4. How Generated Code Was Reviewed, Validated, and Tested by the Candidate
- **Line-by-Line Code Inspection**: Every generated or modified file was rigorously scrutinized to enforce SOLID principles, Clean Architecture rules, and security safeguards (no hardcoded keys, sanitized inputs, and parameterized queries).
- **Compilation & Strict Typechecking**: Continuous static type verification (`tsc --noEmit`) across both the NestJS backend and Next.js 16 frontend with React 19.
- **Automated Test Execution**: All unit and integration test suites were executed and verified against real system endpoints.
- **Manual End-to-End Validation**: Hands-on browser testing covering user flows: account registration with name, JWT authentication, search and category filtering, duplicate item prevention in cart, simulated checkout (PIX, Boleto, and Card), and authenticated streaming downloads.

> For chronological phase-by-phase details, please refer to the complete log in **[docs/AI_USAGE.md](docs/AI_USAGE.md)**.

## 🚀 How to Run the Project

### Prerequisites
- **Node.js** >= 20.x
- **pnpm** >= 9.x or 12.x
- **Docker & Docker Compose**

### 1. Clone the Repository and Install Dependencies
```bash
git clone https://github.com/ludson96/teste-tecnico-juntosefaz.git
cd teste-tecnico-juntosefaz

# Install all monorepo dependencies
pnpm install
```

### 2. Configure Environment Variables
Copy the sample environment file to root and API workspace:
```bash
cp .env.example .env
cp .env.example apps/api/.env
```

Default development configuration in `.env`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/digitalhub?schema=public"
JWT_SECRET="supersecretjwtkeyforlocaldevelopmentonlychangeinprod"
PORT=3333
NEXT_PUBLIC_API_URL="http://localhost:3333/api"
```

### 3. Start Database Container with Docker
```bash
docker compose up -d postgres
```

### 4. Execute Prisma Migrations and Seed Demo Data
```bash
# Run Prisma migrations
pnpm run db:migrate --name init

# Populate database with demo categories, products, and user accounts
pnpm run db:seed
```

### 5. Launch Full Application in Development Mode
```bash
# Starts all workspaces in parallel (API on port 3333 and Web on port 4000)
pnpm run dev
```

Application URLs:
- **Frontend (Web)**: [http://localhost:4000](http://localhost:4000)
- **Backend (API)**: [http://localhost:3333/api](http://localhost:3333/api)
- **OpenAPI Swagger UI**: [http://localhost:3333/api/docs](http://localhost:3333/api/docs)

### 6. Run Automated Tests
```bash
# Run all 6 unit and integration test suites
pnpm run test
```

### 👤 Demo Credentials (Seed)

| Role | E-mail | Password | Permissions |
|---|---|---|---|
| **Administrator** | `admin@digitalhub.local` | `Admin@123456` | Full administrative access and `/admin` dashboard |
| **Customer** | `cliente@digitalhub.local` | `Cliente@123456` | Catalog browsing, Cart, Checkout, and `/my-downloads` |

<div align="center">
  Developed by <strong>Ludson Pereira dos Santos</strong> 🚀<br />
  <a href="https://www.linkedin.com/in/ludson96/">LinkedIn</a> • <a href="https://github.com/ludson96">GitHub</a> • <a href="mailto:ludson_ps27@hotmail.com">E-mail</a>
</div>
