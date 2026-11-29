import { describe, it, expect, beforeEach } from 'vitest';
import { Payment, PaymentMethod, PaymentStatus } from '../src/modules/payments/domain/entities/payment.entity';
import { PaymentRepository } from '../src/modules/payments/domain/repositories/payment.repository.interface';
import {
  CreateGatewayPaymentInput,
  GatewayPaymentResult,
  PaymentGateway,
} from '../src/modules/payments/domain/gateways/payment-gateway.interface';
import { PaymentsService } from '../src/modules/payments/application/services/payments.service';
import { Order, OrderItem, OrderStatus } from '../src/modules/orders/domain/entities/order.entity';
import { OrderRepository } from '../src/modules/orders/domain/repositories/order.repository.interface';
import { User, UserRole } from '../src/modules/users/domain/entities/user.entity';
import { UserRepository } from '../src/modules/users/domain/repositories/user.repository.interface';

class InMemoryPaymentRepository implements PaymentRepository {
  public payments: Payment[] = [];
  public events: any[] = [];
  public grantedAccess: Array<{ userId: string; productId: string; orderId: string }> = [];

  async create(payment: Payment): Promise<Payment> {
    this.payments.push(payment);
    return payment;
  }
  async update(payment: Payment): Promise<Payment> {
    const idx = this.payments.findIndex((p) => p.id === payment.id);
    if (idx !== -1) this.payments[idx] = payment;
    return payment;
  }
  async findById(id: string): Promise<Payment | null> {
    return this.payments.find((p) => p.id === id) || null;
  }
  async findByOrderId(orderId: string): Promise<Payment | null> {
    return this.payments.find((p) => p.orderId === orderId) || null;
  }
  async findByExternalId(externalId: string): Promise<Payment | null> {
    return this.payments.find((p) => p.externalId === externalId) || null;
  }
  async logEvent(paymentId: string, eventType: string, payload: any): Promise<void> {
    this.events.push({ paymentId, eventType, payload });
  }
  async grantProductAccess(userId: string, productId: string, orderId: string): Promise<void> {
    this.grantedAccess.push({ userId, productId, orderId });
  }
}

class MockPaymentGateway implements PaymentGateway {
  async createPayment(input: CreateGatewayPaymentInput): Promise<GatewayPaymentResult> {
    return {
      externalId: `mock_ext_${input.orderId}`,
      status: PaymentStatus.PENDING,
      amount: input.amount,
      qrCodePix: 'pix-code-mock',
    };
  }
  async getPayment(externalId: string): Promise<GatewayPaymentResult> {
    return {
      externalId,
      status: PaymentStatus.APPROVED,
      amount: 4990,
    };
  }
  verifyWebhookSignature(): boolean {
    return true;
  }
}

describe('Payments & Webhooks Use Cases (Integration Abstraction)', () => {
  let payRepo: InMemoryPaymentRepository;
  let gateway: MockPaymentGateway;
  let mockOrderRepo: Partial<OrderRepository>;
  let mockUserRepo: Partial<UserRepository>;
  let paymentsService: PaymentsService;

  const mockUser = User.create({
    name: 'Cliente Teste',
    email: 'cliente@teste.com',
    passwordHash: 'hash',
    role: UserRole.CUSTOMER,
  });

  const mockOrderItem = OrderItem.create({
    orderId: 'order-123',
    productId: 'prod-digital-1',
    productName: 'E-book Arquitetura',
    unitPrice: 4990,
    quantity: 1,
    subtotal: 4990,
  });

  const mockOrder = Order.create(
    {
      userId: mockUser.id,
      totalAmount: 4990,
      status: OrderStatus.PENDING,
      items: [mockOrderItem],
    },
    'order-123',
  );

  beforeEach(() => {
    payRepo = new InMemoryPaymentRepository();
    gateway = new MockPaymentGateway();
    mockOrderRepo = {
      findById: async (id: string) => (id === mockOrder.id ? mockOrder : null),
      updateStatus: async () => {},
    };
    mockUserRepo = {
      findById: async (id: string) => (id === mockUser.id ? mockUser : null),
    };

    paymentsService = new PaymentsService(
      payRepo,
      gateway,
      mockOrderRepo as OrderRepository,
      mockUserRepo as UserRepository,
    );
  });

  it('deve iniciar pagamento via PIX retornando QR code e externalId', async () => {
    const result = await paymentsService.initiatePayment(mockUser.id, {
      orderId: 'order-123',
      paymentMethod: PaymentMethod.PIX,
    });

    expect(result).toBeDefined();
    expect(result.externalId).toBe('mock_ext_order-123');
    expect(result.qrCodePix).toBe('pix-code-mock');
    expect(result.amount).toBe(4990);
    expect(result.status).toBe(PaymentStatus.PENDING);
  });

  it('deve processar webhook de aprovação, atualizar pedido para PAID e liberar acesso digital', async () => {
    // Inicia pagamento primeiro
    await paymentsService.initiatePayment(mockUser.id, {
      orderId: 'order-123',
      paymentMethod: PaymentMethod.PIX,
    });

    // Simula notificação do webhook externo
    const webhookResponse = await paymentsService.handleWebhook({
      externalId: 'mock_ext_order-123',
      status: 'APPROVED',
    });

    expect(webhookResponse.received).toBe(true);
    expect(webhookResponse.status).toBe(PaymentStatus.APPROVED);

    // Verifica que o pedido foi pago e o acesso digital foi concedido
    expect(mockOrder.status).toBe(OrderStatus.PAID);
    expect(payRepo.grantedAccess.length).toBe(1);
    expect(payRepo.grantedAccess[0].productId).toBe('prod-digital-1');
    expect(payRepo.grantedAccess[0].userId).toBe(mockUser.id);
  });
});
