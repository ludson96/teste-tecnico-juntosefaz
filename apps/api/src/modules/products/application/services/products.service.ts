import { ConflictException, NotFoundException } from '@nestjs/common';
import { Product } from '../../domain/entities/product.entity';
import {
  ProductRepository,
  FindProductsFilter,
  PaginatedProducts,
} from '../../domain/repositories/product.repository.interface';
import { CategoryRepository } from '../../../categories/domain/repositories/category.repository.interface';

export interface CreateProductInput {
  name: string;
  slug: string;
  description: string;
  price: number; // Centavos inteiros
  imageUrl: string;
  fileKey: string;
  categoryId: string;
  isActive?: boolean;
}

export class ProductsService {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly categoryRepository: CategoryRepository,
  ) {}

  async create(input: CreateProductInput): Promise<Product> {
    const category = await this.categoryRepository.findById(input.categoryId);
    if (!category) {
      throw new NotFoundException('Categoria informada não existe');
    }

    const existingSlug = await this.productRepository.findBySlug(input.slug);
    if (existingSlug) {
      throw new ConflictException('Já existe um produto cadastrado com este slug');
    }

    const product = Product.create({
      ...input,
      isActive: input.isActive ?? true,
      categoryName: category.name,
    });

    return this.productRepository.create(product);
  }

  async findAll(filter?: FindProductsFilter): Promise<PaginatedProducts> {
    return this.productRepository.findAll(filter);
  }

  async findBySlug(slug: string): Promise<Product> {
    const product = await this.productRepository.findBySlug(slug);
    if (!product) {
      throw new NotFoundException('Produto não encontrado');
    }
    return product;
  }

  async findById(id: string): Promise<Product> {
    const product = await this.productRepository.findById(id);
    if (!product) {
      throw new NotFoundException('Produto não encontrado');
    }
    return product;
  }
}
