import { Module } from '@nestjs/common';
import { PrismaPaymentRepository } from './infrastructure/repositories/prisma-payment.repository';
import { PAYMENT_REPOSITORY_TOKEN } from './domain/repositories/payment.repository.interface';
import { JuntosSeFazPaymentAdapter } from './infrastructure/adapters/juntos-se-faz.adapter';
import { PAYMENT_GATEWAY_TOKEN } from './domain/gateways/payment-gateway.interface';
import { PaymentsService } from './application/services/payments.service';
import { PaymentsController } from './presentation/controllers/payments.controller';
import { OrdersModule } from '../orders/orders.module';
import { ORDER_REPOSITORY_TOKEN } from '../orders/domain/repositories/order.repository.interface';
import { UsersModule } from '../users/users.module';
import { USER_REPOSITORY_TOKEN } from '../users/domain/repositories/user.repository.interface';
import { CartModule } from '../cart/cart.module';
import { CART_REPOSITORY_TOKEN } from '../cart/domain/repositories/cart.repository.interface';

@Module({
  imports: [OrdersModule, UsersModule, CartModule],
  controllers: [PaymentsController],
  providers: [
    PrismaPaymentRepository,
    {
      provide: PAYMENT_REPOSITORY_TOKEN,
      useExisting: PrismaPaymentRepository,
    },
    JuntosSeFazPaymentAdapter,
    {
      provide: PAYMENT_GATEWAY_TOKEN,
      useExisting: JuntosSeFazPaymentAdapter,
    },
    {
      provide: PaymentsService,
      useFactory: (payRepo, gateway, orderRepo, userRepo, cartRepo) =>
        new PaymentsService(payRepo, gateway, orderRepo, userRepo, cartRepo),
      inject: [
        PAYMENT_REPOSITORY_TOKEN,
        PAYMENT_GATEWAY_TOKEN,
        ORDER_REPOSITORY_TOKEN,
        USER_REPOSITORY_TOKEN,
        CART_REPOSITORY_TOKEN,
      ],
    },
  ],
  exports: [PAYMENT_REPOSITORY_TOKEN, PAYMENT_GATEWAY_TOKEN, PaymentsService],
})
export class PaymentsModule {}
