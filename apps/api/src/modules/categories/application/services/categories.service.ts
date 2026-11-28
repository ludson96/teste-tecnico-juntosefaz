import { ConflictException } from '@nestjs/common';
import { Category } from '../../domain/entities/category.entity';
import { CategoryRepository } from '../../domain/repositories/category.repository.interface';

export class CategoriesService {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async create(input: { name: string; slug: string; description?: string }): Promise<Category> {
    const existing = await this.categoryRepository.findBySlug(input.slug);
    if (existing) {
      throw new ConflictException('Já existe uma categoria cadastrada com este slug');
    }

    const category = Category.create(input);
    return this.categoryRepository.create(category);
  }

  async findAll(): Promise<Category[]> {
    return this.categoryRepository.findAll();
  }
}
