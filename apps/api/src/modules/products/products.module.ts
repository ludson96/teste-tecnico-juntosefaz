import { Module } from '@nestjs/common';
import { PrismaProductRepository } from './infrastructure/repositories/prisma-product.repository';
import { PRODUCT_REPOSITORY_TOKEN } from './domain/repositories/product.repository.interface';
import { ProductsService } from './application/services/products.service';
import { ProductsController } from './presentation/controllers/products.controller';
import { CategoriesModule } from '../categories/categories.module';
import { CATEGORY_REPOSITORY_TOKEN } from '../categories/domain/repositories/category.repository.interface';

@Module({
  imports: [CategoriesModule],
  controllers: [ProductsController],
  providers: [
    PrismaProductRepository,
    {
      provide: PRODUCT_REPOSITORY_TOKEN,
      useExisting: PrismaProductRepository,
    },
    {
      provide: ProductsService,
      useFactory: (prodRepo, catRepo) => new ProductsService(prodRepo, catRepo),
      inject: [PRODUCT_REPOSITORY_TOKEN, CATEGORY_REPOSITORY_TOKEN],
    },
  ],
  exports: [PRODUCT_REPOSITORY_TOKEN, ProductsService],
})
export class ProductsModule {}
