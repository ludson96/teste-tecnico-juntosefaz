import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../common/prisma/prisma.service';
import { Product } from '../../domain/entities/product.entity';
import {
  ProductRepository,
  FindProductsFilter,
  PaginatedProducts,
} from '../../domain/repositories/product.repository.interface';
import { Prisma } from '@prisma/client';

@Injectable()
export class PrismaProductRepository implements ProductRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(product: Product): Promise<Product> {
    const raw = await this.prisma.product.create({
      data: {
        id: product.id,
        name: product.name,
        slug: product.slug,
        description: product.description,
        price: product.price,
        imageUrl: product.imageUrl,
        fileKey: product.fileKey,
        categoryId: product.categoryId,
        isActive: product.isActive,
      },
      include: {
        category: true,
      },
    });

    return this.toDomain(raw);
  }

  async update(product: Product): Promise<Product> {
    const raw = await this.prisma.product.update({
      where: { id: product.id },
      data: {
        name: product.name,
        slug: product.slug,
        description: product.description,
        price: product.price,
        imageUrl: product.imageUrl,
        fileKey: product.fileKey,
        categoryId: product.categoryId,
        isActive: product.isActive,
      },
      include: {
        category: true,
      },
    });

    return this.toDomain(raw);
  }

  async findById(id: string): Promise<Product | null> {
    const raw = await this.prisma.product.findUnique({
      where: { id },
      include: { category: true },
    });
    return raw ? this.toDomain(raw) : null;
  }

  async findBySlug(slug: string): Promise<Product | null> {
    const raw = await this.prisma.product.findUnique({
      where: { slug },
      include: { category: true },
    });
    return raw ? this.toDomain(raw) : null;
  }

  async findAll(filter: FindProductsFilter = {}): Promise<PaginatedProducts> {
    const page = filter.page && filter.page > 0 ? filter.page : 1;
    const limit = filter.limit && filter.limit > 0 ? filter.limit : 12;
    const skip = (page - 1) * limit;

    const where: Prisma.ProductWhereInput = {};

    if (filter.isActive !== undefined) {
      where.isActive = filter.isActive;
    }

    if (filter.categorySlug) {
      where.category = { slug: filter.categorySlug };
    } else if (filter.categoryId) {
      where.categoryId = filter.categoryId;
    }

    if (filter.search) {
      where.OR = [
        { name: { contains: filter.search, mode: 'insensitive' } },
        { description: { contains: filter.search, mode: 'insensitive' } },
      ];
    }

    const [total, items] = await Promise.all([
      this.prisma.product.count({ where }),
      this.prisma.product.findMany({
        where,
        include: { category: true },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return {
      items: items.map((i) => this.toDomain(i)),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
    };
  }

  private toDomain(raw: any): Product {
    return Product.create(
      {
        name: raw.name,
        slug: raw.slug,
        description: raw.description,
        price: raw.price,
        imageUrl: raw.imageUrl,
        fileKey: raw.fileKey,
        categoryId: raw.categoryId,
        categoryName: raw.category?.name,
        isActive: raw.isActive,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
      },
      raw.id,
    );
  }
}
