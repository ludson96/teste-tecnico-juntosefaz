import 'reflect-metadata';
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { JwtService } from '@nestjs/jwt';
import { AuthController } from '../src/modules/auth/presentation/controllers/auth.controller';
import { ProductsController } from '../src/modules/products/presentation/controllers/products.controller';
import { RegisterUserUseCase } from '../src/modules/users/application/use-cases/register-user.use-case';
import { AuthenticateUserUseCase } from '../src/modules/users/application/use-cases/authenticate-user.use-case';
import { GetUserProfileUseCase } from '../src/modules/users/application/use-cases/get-user-profile.use-case';
import { ProductsService } from '../src/modules/products/application/services/products.service';
import { JwtAuthGuard } from '../src/common/guards/jwt-auth.guard';
import { RolesGuard } from '../src/common/guards/roles.guard';
import { UserRole } from '../src/modules/users/domain/entities/user.entity';

describe('DigitalHub API — Testes de Integração HTTP (Controllers & Pipes)', () => {
  let app: INestApplication;

  const mockUser = {
    id: 'user-uuid-123',
    name: 'Desenvolvedor Teste',
    email: 'teste@digitalhub.com',
    role: UserRole.CUSTOMER,
    createdAt: new Date(),
  };

  const mockAdminUser = {
    id: 'admin-uuid-456',
    name: 'Admin Teste',
    email: 'admin@digitalhub.com',
    role: UserRole.ADMIN,
    createdAt: new Date(),
  };

  const mockProduct = {
    id: 'prod-uuid-1',
    name: 'E-book TypeScript Limpo',
    slug: 'e-book-typescript-limpo',
    description: 'Guia completo de arquitetura limpa em TS',
    price: 4990,
    imageUrl: 'https://images.unsplash.com/photo-1',
    fileKey: 'typescript-limpo.pdf',
    categoryId: 'cat-1',
    categoryName: 'E-books',
    isActive: true,
    createdAt: new Date(),
  };

  beforeAll(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      controllers: [AuthController, ProductsController],
      providers: [
        {
          provide: JwtService,
          useValue: {
            sign: (payload: any) => `mock_jwt_token_${payload.role}`,
            verify: (token: string) => ({
              sub: 'user-uuid-123',
              email: 'teste@digitalhub.com',
              role: token.includes('ADMIN') ? UserRole.ADMIN : UserRole.CUSTOMER,
            }),
          },
        },
        {
          provide: RegisterUserUseCase,
          useValue: {
            execute: async (dto: any) => ({
              id: 'user-new-id',
              name: dto.name,
              email: dto.email,
              role: dto.role || UserRole.CUSTOMER,
              createdAt: new Date(),
            }),
          },
        },
        {
          provide: AuthenticateUserUseCase,
          useValue: {
            execute: async (dto: any) => {
              if (dto.password === 'senha-invalida') {
                throw new Error('Credenciais inválidas');
              }
              return mockUser;
            },
          },
        },
        {
          provide: GetUserProfileUseCase,
          useValue: {
            execute: async (userId: string) => mockUser,
          },
        },
        {
          provide: ProductsService,
          useValue: {
            findAll: async (filters: any) => ({
              items: [mockProduct],
              total: 1,
              page: filters.page || 1,
              limit: filters.limit || 12,
              totalPages: 1,
            }),
            findBySlug: async (slug: string) => {
              if (slug === mockProduct.slug) return mockProduct;
              throw new Error('Produto não encontrado');
            },
            create: async (dto: any) => ({
              ...mockProduct,
              ...dto,
              id: 'prod-new-id',
            }),
          },
        },
      ],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({
        canActivate: (context: any) => {
          const req = context.switchToHttp().getRequest();
          const authHeader = req.headers['authorization'];
          if (!authHeader) return false;
          req.user = authHeader.includes('ADMIN') ? mockAdminUser : mockUser;
          return true;
        },
      })
      .overrideGuard(RolesGuard)
      .useValue({
        canActivate: (context: any) => {
          const req = context.switchToHttp().getRequest();
          return req.user?.role === UserRole.ADMIN;
        },
      })
      .compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    if (app) {
      await app.close();
    }
  });

  describe('POST /auth/register', () => {
    it('deve validar payload e registrar novo usuário com sucesso (201)', async () => {
      const res = await request(app.getHttpServer())
        .post('/auth/register')
        .send({
          name: 'Novo Aluno',
          email: 'novo@digitalhub.com',
          password: 'password123',
        });

      expect(res.status).toBe(201);
      expect(res.body.user).toBeDefined();
      expect(res.body.user.email).toBe('novo@digitalhub.com');
      expect(res.body.accessToken).toBeDefined();
    });

    it('deve rejeitar registro com e-mail inválido (400)', async () => {
      const res = await request(app.getHttpServer())
        .post('/auth/register')
        .send({
          name: 'Nome',
          email: 'email-invalido',
          password: '123', // menos de 6 caracteres
        });

      expect(res.status).toBe(400);
    });
  });

  describe('POST /auth/login', () => {
    it('deve autenticar usuário válido e retornar token JWT (200)', async () => {
      const res = await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: 'teste@digitalhub.com',
          password: 'password123',
        });

      expect(res.status).toBe(200);
      expect(res.body.accessToken).toBeDefined();
      expect(res.body.user.email).toBe('teste@digitalhub.com');
    });
  });

  describe('GET /products (Catálogo Público)', () => {
    it('deve retornar lista paginada de produtos ativos sem exigir autenticação (200)', async () => {
      const res = await request(app.getHttpServer()).get('/products');

      expect(res.status).toBe(200);
      expect(res.body.items).toBeInstanceOf(Array);
      expect(res.body.items.length).toBe(1);
      expect(res.body.items[0].slug).toBe('e-book-typescript-limpo');
      expect(res.body.total).toBe(1);
    });
  });

  describe('GET /products/:slug (Detalhes do Produto)', () => {
    it('deve retornar produto por slug existente (200)', async () => {
      const res = await request(app.getHttpServer()).get('/products/e-book-typescript-limpo');

      expect(res.status).toBe(200);
      expect(res.body.name).toBe('E-book TypeScript Limpo');
      expect(res.body.price).toBe(4990);
    });
  });

  describe('POST /products (Apenas Admin)', () => {
    it('deve barrar criação de produto se não estiver autenticado (403)', async () => {
      const res = await request(app.getHttpServer())
        .post('/products')
        .send({
          name: 'Curso Docker Pro',
          slug: 'curso-docker-pro',
          description: 'Aprenda containers do zero ao avançado',
          price: 9900,
          imageUrl: 'https://images.unsplash.com/docker',
          fileKey: 'docker-pro.zip',
          categoryId: 'cat-courses',
        });

      expect(res.status).toBe(403);
    });

    it('deve permitir criação quando usuário for ADMIN (201)', async () => {
      const res = await request(app.getHttpServer())
        .post('/products')
        .set('Authorization', 'Bearer mock_jwt_token_ADMIN')
        .send({
          name: 'Curso Docker Pro',
          slug: 'curso-docker-pro',
          description: 'Aprenda containers do zero ao avançado',
          price: 9900,
          imageUrl: 'https://images.unsplash.com/docker',
          fileKey: 'docker-pro.zip',
          categoryId: 'cat-courses',
        });

      expect(res.status).toBe(201);
      expect(res.body.name).toBe('Curso Docker Pro');
    });
  });
});
