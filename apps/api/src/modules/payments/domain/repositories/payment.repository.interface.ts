import { Payment } from '../entities/payment.entity';

export interface PaymentRepository {
  create(payment: Payment): Promise<Payment>;
  update(payment: Payment): Promise<Payment>;
  findById(id: string): Promise<Payment | null>;
  findByOrderId(orderId: string): Promise<Payment | null>;
  findByExternalId(externalId: string): Promise<Payment | null>;
  logEvent(paymentId: string, eventType: string, payload: any): Promise<void>;
  grantProductAccess(userId: string, productId: string, orderId: string): Promise<void>;
}

export const PAYMENT_REPOSITORY_TOKEN = Symbol('PaymentRepository');
