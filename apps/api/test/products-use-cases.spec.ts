import { describe, it, expect, beforeEach } from 'vitest';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { Category } from '../src/modules/categories/domain/entities/category.entity';
import { CategoryRepository } from '../src/modules/categories/domain/repositories/category.repository.interface';
import { CategoriesService } from '../src/modules/categories/application/services/categories.service';
import { Product } from '../src/modules/products/domain/entities/product.entity';
import {
  ProductRepository,
  FindProductsFilter,
  PaginatedProducts,
} from '../src/modules/products/domain/repositories/product.repository.interface';
import { ProductsService } from '../src/modules/products/application/services/products.service';

class InMemoryCategoryRepository implements CategoryRepository {
  private items: Category[] = [];

  async create(category: Category): Promise<Category> {
    this.items.push(category);
    return category;
  }
  async findAll(): Promise<Category[]> {
    return this.items;
  }
  async findBySlug(slug: string): Promise<Category | null> {
    return this.items.find((c) => c.slug === slug) || null;
  }
  async findById(id: string): Promise<Category | null> {
    return this.items.find((c) => c.id === id) || null;
  }
}

class InMemoryProductRepository implements ProductRepository {
  private items: Product[] = [];

  async create(product: Product): Promise<Product> {
    this.items.push(product);
    return product;
  }
  async update(product: Product): Promise<Product> {
    const index = this.items.findIndex((p) => p.id === product.id);
    if (index !== -1) this.items[index] = product;
    return product;
  }
  async findById(id: string): Promise<Product | null> {
    return this.items.find((p) => p.id === id) || null;
  }
  async findBySlug(slug: string): Promise<Product | null> {
    return this.items.find((p) => p.slug === slug) || null;
  }
  async findAll(filter: FindProductsFilter = {}): Promise<PaginatedProducts> {
    let result = [...this.items];
    if (filter.isActive !== undefined) {
      result = result.filter((p) => p.isActive === filter.isActive);
    }
    if (filter.search) {
      const q = filter.search.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q),
      );
    }
    return {
      items: result,
      total: result.length,
      page: 1,
      limit: 10,
      totalPages: 1,
    };
  }
}

describe('Products & Categories Use Cases (Clean Architecture / DDD)', () => {
  let catRepo: InMemoryCategoryRepository;
  let prodRepo: InMemoryProductRepository;
  let catService: CategoriesService;
  let prodService: ProductsService;

  beforeEach(() => {
    catRepo = new InMemoryCategoryRepository();
    prodRepo = new InMemoryProductRepository();
    catService = new CategoriesService(catRepo);
    prodService = new ProductsService(prodRepo, catRepo);
  });

  it('deve criar uma categoria com sucesso', async () => {
    const cat = await catService.create({
      name: 'E-books',
      slug: 'ebooks',
      description: 'Livros digitais',
    });

    expect(cat.id).toBeDefined();
    expect(cat.name).toBe('E-books');
    expect(cat.slug).toBe('ebooks');
  });

  it('deve rejeitar categoria com slug duplicado', async () => {
    await catService.create({ name: 'E-books', slug: 'ebooks' });
    await expect(catService.create({ name: 'Outros E-books', slug: 'ebooks' })).rejects.toThrow(
      ConflictException,
    );
  });

  it('deve criar um produto com preço em centavos inteiros', async () => {
    const cat = await catService.create({ name: 'E-books', slug: 'ebooks' });

    const prod = await prodService.create({
      name: 'Guia Clean Code',
      slug: 'guia-clean-code',
      description: 'Aprenda boas práticas de código',
      price: 3990, // R$ 39,90
      imageUrl: 'https://img.com/capa.jpg',
      fileKey: 'ebook-clean-code.pdf',
      categoryId: cat.id,
    });

    expect(prod.id).toBeDefined();
    expect(prod.price).toBe(3990);
    expect(prod.categoryName).toBe('E-books');
    expect(prod.isActive).toBe(true);
  });

  it('deve lançar erro ao criar produto com categoria inexistente', async () => {
    await expect(
      prodService.create({
        name: 'Invalido',
        slug: 'invalido',
        description: 'Sem categoria',
        price: 1000,
        imageUrl: 'url',
        fileKey: 'key',
        categoryId: 'inexistente',
      }),
    ).rejects.toThrow(NotFoundException);
  });

  it('deve filtrar produtos ativos por busca textual', async () => {
    const cat = await catService.create({ name: 'Templates', slug: 'templates' });
    await prodService.create({
      name: 'Dashboard UI Kit',
      slug: 'dashboard-ui-kit',
      description: 'Kit de UI para Figma',
      price: 9900,
      imageUrl: 'url',
      fileKey: 'key1',
      categoryId: cat.id,
    });
    await prodService.create({
      name: 'Landing Page HTML',
      slug: 'landing-page-html',
      description: 'Template de landing page',
      price: 4900,
      imageUrl: 'url',
      fileKey: 'key2',
      categoryId: cat.id,
    });

    const result = await prodService.findAll({ search: 'Dashboard', isActive: true });
    expect(result.items.length).toBe(1);
    expect(result.items[0].name).toBe('Dashboard UI Kit');
  });
});
