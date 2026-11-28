import { Module } from '@nestjs/common';
import { PrismaCategoryRepository } from './infrastructure/repositories/prisma-category.repository';
import { CATEGORY_REPOSITORY_TOKEN } from './domain/repositories/category.repository.interface';
import { CategoriesService } from './application/services/categories.service';
import { CategoriesController } from './presentation/controllers/categories.controller';

@Module({
  controllers: [CategoriesController],
  providers: [
    PrismaCategoryRepository,
    {
      provide: CATEGORY_REPOSITORY_TOKEN,
      useExisting: PrismaCategoryRepository,
    },
    {
      provide: CategoriesService,
      useFactory: (repo) => new CategoriesService(repo),
      inject: [CATEGORY_REPOSITORY_TOKEN],
    },
  ],
  exports: [CATEGORY_REPOSITORY_TOKEN, CategoriesService],
})
export class CategoriesModule {}
