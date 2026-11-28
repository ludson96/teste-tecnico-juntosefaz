import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../common/prisma/prisma.service';
import { Category } from '../../domain/entities/category.entity';
import { CategoryRepository } from '../../domain/repositories/category.repository.interface';

@Injectable()
export class PrismaCategoryRepository implements CategoryRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(category: Category): Promise<Category> {
    const raw = await this.prisma.category.create({
      data: {
        id: category.id,
        name: category.name,
        slug: category.slug,
        description: category.description,
      },
    });
    return this.toDomain(raw);
  }

  async findAll(): Promise<Category[]> {
    const list = await this.prisma.category.findMany({
      orderBy: { name: 'asc' },
    });
    return list.map((item) => this.toDomain(item));
  }

  async findBySlug(slug: string): Promise<Category | null> {
    const raw = await this.prisma.category.findUnique({
      where: { slug },
    });
    return raw ? this.toDomain(raw) : null;
  }

  async findById(id: string): Promise<Category | null> {
    const raw = await this.prisma.category.findUnique({
      where: { id },
    });
    return raw ? this.toDomain(raw) : null;
  }

  private toDomain(raw: any): Category {
    return Category.create(
      {
        name: raw.name,
        slug: raw.slug,
        description: raw.description,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
      },
      raw.id,
    );
  }
}
