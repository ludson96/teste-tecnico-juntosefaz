import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../common/prisma/prisma.service';
import { Payment, PaymentMethod, PaymentStatus } from '../../domain/entities/payment.entity';
import { PaymentRepository } from '../../domain/repositories/payment.repository.interface';
import {
  PaymentMethod as PrismaPaymentMethod,
  PaymentStatus as PrismaPaymentStatus,
} from '@prisma/client';

@Injectable()
export class PrismaPaymentRepository implements PaymentRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(payment: Payment): Promise<Payment> {
    const raw = await this.prisma.payment.create({
      data: {
        id: payment.id,
        orderId: payment.orderId,
        gateway: payment.gateway,
        externalId: payment.externalId,
        amount: payment.amount,
        status: payment.status as unknown as PrismaPaymentStatus,
        paymentMethod: payment.paymentMethod as unknown as PrismaPaymentMethod,
      },
    });

    return this.toDomain(raw);
  }

  async update(payment: Payment): Promise<Payment> {
    const raw = await this.prisma.payment.update({
      where: { id: payment.id },
      data: {
        status: payment.status as unknown as PrismaPaymentStatus,
        externalId: payment.externalId,
        updatedAt: payment.updatedAt,
      },
    });

    return this.toDomain(raw);
  }

  async findById(id: string): Promise<Payment | null> {
    const raw = await this.prisma.payment.findUnique({
      where: { id },
    });
    return raw ? this.toDomain(raw) : null;
  }

  async findByOrderId(orderId: string): Promise<Payment | null> {
    const raw = await this.prisma.payment.findFirst({
      where: { orderId },
      orderBy: { createdAt: 'desc' },
    });
    return raw ? this.toDomain(raw) : null;
  }

  async findByExternalId(externalId: string): Promise<Payment | null> {
    const raw = await this.prisma.payment.findFirst({
      where: { externalId },
    });
    return raw ? this.toDomain(raw) : null;
  }

  async logEvent(paymentId: string, eventType: string, payload: any): Promise<void> {
    await this.prisma.paymentEvent.create({
      data: {
        paymentId,
        eventType,
        payload: payload || {},
        processedAt: new Date(),
      },
    });
  }

  async grantProductAccess(userId: string, productId: string, orderId: string): Promise<void> {
    await this.prisma.digitalProductAccess.upsert({
      where: {
        userId_productId: {
          userId,
          productId,
        },
      },
      update: {},
      create: {
        userId,
        productId,
        orderId,
      },
    });
  }

  private toDomain(raw: any): Payment {
    return Payment.create(
      {
        orderId: raw.orderId,
        gateway: raw.gateway,
        externalId: raw.externalId,
        amount: raw.amount,
        status: raw.status as PaymentStatus,
        paymentMethod: raw.paymentMethod as PaymentMethod,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
      },
      raw.id,
    );
  }
}
