import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { Payment, PaymentMethod, PaymentStatus } from '../../domain/entities/payment.entity';
import { PaymentRepository } from '../../domain/repositories/payment.repository.interface';
import { PaymentGateway } from '../../domain/gateways/payment-gateway.interface';
import { OrderRepository } from '../../../orders/domain/repositories/order.repository.interface';
import { UserRepository } from '../../../users/domain/repositories/user.repository.interface';
import { CartRepository } from '../../../cart/domain/repositories/cart.repository.interface';

export interface InitiatePaymentInput {
  orderId: string;
  paymentMethod: PaymentMethod;
  creditCard?: {
    holderName: string;
    numberLast4: string;
  };
}

export class PaymentsService {
  constructor(
    private readonly paymentRepository: PaymentRepository,
    private readonly paymentGateway: PaymentGateway,
    private readonly orderRepository: OrderRepository,
    private readonly userRepository: UserRepository,
    private readonly cartRepository?: CartRepository,
  ) {}

  async initiatePayment(userId: string, input: InitiatePaymentInput) {
    const order = await this.orderRepository.findById(input.orderId);
    if (!order) {
      throw new NotFoundException('Pedido não encontrado');
    }
    if (order.userId !== userId) {
      throw new NotFoundException('Pedido não encontrado');
    }

    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    // Cria registro de pagamento interno em PENDING
    let payment = await this.paymentRepository.findByOrderId(order.id);
    if (!payment) {
      payment = Payment.create({
        orderId: order.id,
        gateway: 'JUNTOS_SE_FAZ',
        amount: order.totalAmount, // Centavos inteiros
        status: PaymentStatus.PENDING,
        paymentMethod: input.paymentMethod,
      });
      payment = await this.paymentRepository.create(payment);
    }

    // Comunica com o Gateway
    const gatewayResult = await this.paymentGateway.createPayment({
      orderId: order.id,
      amount: order.totalAmount,
      customer: {
        name: user.name,
        email: user.email,
      },
      paymentMethod: input.paymentMethod,
      creditCard: input.creditCard,
    });

    // Atualiza com identificador externo
    payment.setExternalId(gatewayResult.externalId);
    await this.paymentRepository.update(payment);
    await this.paymentRepository.logEvent(payment.id, 'PAYMENT_INITIATED', gatewayResult);

    // Esvazia o carrinho do usuário após a escolha e geração do método de pagamento
    if (this.cartRepository) {
      try {
        const cart = await this.cartRepository.findOrCreateByUserId(userId);
        if (cart) {
          await this.cartRepository.clearCart(cart.id);
        }
      } catch {
        // Não falha a inicialização do pagamento caso o carrinho já esteja limpo
      }
    }

    return {
      paymentId: payment.id,
      externalId: gatewayResult.externalId,
      status: payment.status,
      amount: payment.amount,
      paymentMethod: payment.paymentMethod,
      qrCodePix: gatewayResult.qrCodePix,
      barcodeBoleto: gatewayResult.barcodeBoleto,
      checkoutUrl: gatewayResult.checkoutUrl,
    };
  }

  async getPaymentStatus(orderId: string, userId: string) {
    const order = await this.orderRepository.findById(orderId);
    if (!order || order.userId !== userId) {
      throw new NotFoundException('Pedido não encontrado');
    }

    const payment = await this.paymentRepository.findByOrderId(orderId);
    if (!payment) {
      throw new NotFoundException('Pagamento não localizado para este pedido');
    }

    // Se ainda estiver PENDING e possuir externalId, consulta o status no gateway
    if (payment.status === PaymentStatus.PENDING && payment.externalId) {
      const externalStatus = await this.paymentGateway.getPayment(payment.externalId);
      if (externalStatus.status === PaymentStatus.APPROVED) {
        await this.handlePaymentApproved(payment, order);
      }
    }

    return {
      id: payment.id,
      orderId: payment.orderId,
      status: payment.status,
      amount: payment.amount,
      paymentMethod: payment.paymentMethod,
      updatedAt: payment.updatedAt,
    };
  }

  async handleWebhook(payload: any, signature?: string) {
    const isValid = this.paymentGateway.verifyWebhookSignature(payload, signature);
    if (!isValid) {
      throw new UnauthorizedException('Assinatura do webhook inválida');
    }

    const externalId = payload.externalId || payload.id;
    if (!externalId) {
      throw new BadRequestException('Payload do webhook sem identificador externo');
    }

    const payment = await this.paymentRepository.findByExternalId(externalId);
    if (!payment) {
      throw new NotFoundException(`Transação ${externalId} não localizada`);
    }

    await this.paymentRepository.logEvent(payment.id, 'WEBHOOK_RECEIVED', payload);

    const externalStatus = payload.status?.toUpperCase();

    if (externalStatus === 'APPROVED' || externalStatus === 'PAID') {
      const order = await this.orderRepository.findById(payment.orderId);
      if (order) {
        await this.handlePaymentApproved(payment, order);
      }
    } else if (externalStatus === 'DECLINED' || externalStatus === 'FAILED') {
      payment.markAsDeclined();
      await this.paymentRepository.update(payment);
      const order = await this.orderRepository.findById(payment.orderId);
      if (order) {
        order.markAsFailed();
        await this.orderRepository.updateStatus(order);
      }
    }

    return { received: true, status: payment.status };
  }

  private async handlePaymentApproved(payment: Payment, order: any): Promise<void> {
    payment.markAsApproved();
    await this.paymentRepository.update(payment);

    order.markAsPaid();
    await this.orderRepository.updateStatus(order);

    // Regra Crítica: Liberar acesso ao produto digital após aprovação
    for (const item of order.items) {
      await this.paymentRepository.grantProductAccess(order.userId, item.productId, order.id);
    }
  }
}
