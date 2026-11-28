import { Module } from '@nestjs/common';
import { PrismaOrderRepository } from './infrastructure/repositories/prisma-order.repository';
import { ORDER_REPOSITORY_TOKEN } from './domain/repositories/order.repository.interface';
import { OrdersService } from './application/services/orders.service';
import { OrdersController } from './presentation/controllers/orders.controller';
import { CartModule } from '../cart/cart.module';
import { CART_REPOSITORY_TOKEN } from '../cart/domain/repositories/cart.repository.interface';
import { ProductsModule } from '../products/products.module';
import { PRODUCT_REPOSITORY_TOKEN } from '../products/domain/repositories/product.repository.interface';

@Module({
  imports: [CartModule, ProductsModule],
  controllers: [OrdersController],
  providers: [
    PrismaOrderRepository,
    {
      provide: ORDER_REPOSITORY_TOKEN,
      useExisting: PrismaOrderRepository,
    },
    {
      provide: OrdersService,
      useFactory: (orderRepo, cartRepo, prodRepo) => new OrdersService(orderRepo, cartRepo, prodRepo),
      inject: [ORDER_REPOSITORY_TOKEN, CART_REPOSITORY_TOKEN, PRODUCT_REPOSITORY_TOKEN],
    },
  ],
  exports: [ORDER_REPOSITORY_TOKEN, OrdersService],
})
export class OrdersModule {}
