import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../common/prisma/prisma.service';
import { Cart, CartItem } from '../../domain/entities/cart.entity';
import { CartRepository } from '../../domain/repositories/cart.repository.interface';

@Injectable()
export class PrismaCartRepository implements CartRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findOrCreateByUserId(userId: string): Promise<Cart> {
    let raw = await this.prisma.cart.findUnique({
      where: { userId },
      include: {
        items: {
          include: { product: true },
        },
      },
    });

    if (!raw) {
      raw = await this.prisma.cart.create({
        data: { userId },
        include: {
          items: {
            include: { product: true },
          },
        },
      });
    }

    const items = raw.items.map((i) =>
      CartItem.create(
        {
          cartId: i.cartId,
          productId: i.productId,
          quantity: i.quantity,
          productName: i.product?.name,
          unitPrice: i.product?.price,
          imageUrl: i.product?.imageUrl,
        },
        i.id,
      ),
    );

    return Cart.create(
      {
        userId: raw.userId,
        items,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
      },
      raw.id,
    );
  }

  async addItem(cartId: string, productId: string): Promise<void> {
    await this.prisma.cartItem.upsert({
      where: {
        cartId_productId: {
          cartId,
          productId,
        },
      },
      update: { quantity: 1 },
      create: {
        cartId,
        productId,
        quantity: 1,
      },
    });
  }

  async removeItem(cartId: string, productId: string): Promise<void> {
    await this.prisma.cartItem.deleteMany({
      where: { cartId, productId },
    });
  }

  async clearCart(cartId: string): Promise<void> {
    await this.prisma.cartItem.deleteMany({
      where: { cartId },
    });
  }

  async userAlreadyOwnsProduct(userId: string, productId: string): Promise<boolean> {
    const access = await this.prisma.digitalProductAccess.findUnique({
      where: {
        userId_productId: {
          userId,
          productId,
        },
      },
    });
    return !!access;
  }
}
