import { Module } from '@nestjs/common';
import { PrismaCartRepository } from './infrastructure/repositories/prisma-cart.repository';
import { CART_REPOSITORY_TOKEN } from './domain/repositories/cart.repository.interface';
import { CartService } from './application/services/cart.service';
import { CartController } from './presentation/controllers/cart.controller';
import { ProductsModule } from '../products/products.module';
import { PRODUCT_REPOSITORY_TOKEN } from '../products/domain/repositories/product.repository.interface';

@Module({
  imports: [ProductsModule],
  controllers: [CartController],
  providers: [
    PrismaCartRepository,
    {
      provide: CART_REPOSITORY_TOKEN,
      useExisting: PrismaCartRepository,
    },
    {
      provide: CartService,
      useFactory: (cartRepo, prodRepo) => new CartService(cartRepo, prodRepo),
      inject: [CART_REPOSITORY_TOKEN, PRODUCT_REPOSITORY_TOKEN],
    },
  ],
  exports: [CART_REPOSITORY_TOKEN, CartService],
})
export class CartModule {}
