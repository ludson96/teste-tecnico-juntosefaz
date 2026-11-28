import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../common/prisma/prisma.service';
import { Order, OrderItem, OrderStatus } from '../../domain/entities/order.entity';
import { OrderRepository } from '../../domain/repositories/order.repository.interface';
import { OrderStatus as PrismaOrderStatus } from '@prisma/client';

@Injectable()
export class PrismaOrderRepository implements OrderRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(order: Order): Promise<Order> {
    const raw = await this.prisma.order.create({
      data: {
        id: order.id,
        userId: order.userId,
        totalAmount: order.totalAmount,
        status: order.status as unknown as PrismaOrderStatus,
        items: {
          create: order.items.map((i) => ({
            id: i.id,
            productId: i.productId,
            productName: i.productName,
            unitPrice: i.unitPrice,
            quantity: i.quantity,
            subtotal: i.subtotal,
          })),
        },
      },
      include: {
        items: true,
      },
    });

    return this.toDomain(raw);
  }

  async findById(id: string): Promise<Order | null> {
    const raw = await this.prisma.order.findUnique({
      where: { id },
      include: { items: true },
    });
    return raw ? this.toDomain(raw) : null;
  }

  async findByUserId(userId: string): Promise<Order[]> {
    const list = await this.prisma.order.findMany({
      where: { userId },
      include: { items: true },
      orderBy: { createdAt: 'desc' },
    });
    return list.map((o) => this.toDomain(o));
  }

  async updateStatus(order: Order): Promise<void> {
    await this.prisma.order.update({
      where: { id: order.id },
      data: {
        status: order.status as unknown as PrismaOrderStatus,
        updatedAt: order.updatedAt,
      },
    });
  }

  private toDomain(raw: any): Order {
    const items = raw.items.map((i: any) =>
      OrderItem.create(
        {
          orderId: i.orderId,
          productId: i.productId,
          productName: i.productName,
          unitPrice: i.unitPrice,
          quantity: i.quantity,
          subtotal: i.subtotal,
        },
        i.id,
      ),
    );

    return Order.create(
      {
        userId: raw.userId,
        totalAmount: raw.totalAmount,
        status: raw.status as OrderStatus,
        items,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
      },
      raw.id,
    );
  }
}
