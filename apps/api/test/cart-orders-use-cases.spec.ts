import { describe, it, expect, beforeEach } from 'vitest';
import { BadRequestException, ConflictException } from '@nestjs/common';
import { Cart, CartItem } from '../src/modules/cart/domain/entities/cart.entity';
import { CartRepository } from '../src/modules/cart/domain/repositories/cart.repository.interface';
import { CartService } from '../src/modules/cart/application/services/cart.service';
import { Product } from '../src/modules/products/domain/entities/product.entity';
import { ProductRepository } from '../src/modules/products/domain/repositories/product.repository.interface';
import { Order, OrderStatus } from '../src/modules/orders/domain/entities/order.entity';
import { OrderRepository } from '../src/modules/orders/domain/repositories/order.repository.interface';
import { OrdersService } from '../src/modules/orders/application/services/orders.service';

class InMemoryCartRepository implements CartRepository {
  public carts: Map<string, Cart> = new Map();
  public ownedProducts: Set<string> = new Set(); // userId:productId

  async findOrCreateByUserId(userId: string): Promise<Cart> {
    if (!this.carts.has(userId)) {
      this.carts.set(userId, Cart.create({ userId, items: [] }));
    }
    return this.carts.get(userId)!;
  }

  async addItem(cartId: string, productId: string): Promise<void> {
    for (const [userId, cart] of this.carts.entries()) {
      if (cart.id === cartId) {
        cart.addItem(
          CartItem.create({
            cartId,
            productId,
            quantity: 1,
            unitPrice: 5000,
            productName: 'Sample',
          }),
        );
        break;
      }
    }
  }

  async removeItem(cartId: string, productId: string): Promise<void> {
    for (const [userId, cart] of this.carts.entries()) {
      if (cart.id === cartId) {
        cart.removeItem(productId);
        break;
      }
    }
  }

  async clearCart(cartId: string): Promise<void> {
    for (const [userId, cart] of this.carts.entries()) {
      if (cart.id === cartId) {
        cart.clear();
        break;
      }
    }
  }

  async userAlreadyOwnsProduct(userId: string, productId: string): Promise<boolean> {
    return this.ownedProducts.has(`${userId}:${productId}`);
  }
}

class InMemoryOrderRepository implements OrderRepository {
  public orders: Order[] = [];

  async create(order: Order): Promise<Order> {
    this.orders.push(order);
    return order;
  }

  async findById(id: string): Promise<Order | null> {
    return this.orders.find((o) => o.id === id) || null;
  }

  async findByUserId(userId: string): Promise<Order[]> {
    return this.orders.filter((o) => o.userId === userId);
  }

  async updateStatus(order: Order): Promise<void> {
    const idx = this.orders.findIndex((o) => o.id === order.id);
    if (idx !== -1) this.orders[idx] = order;
  }
}

describe('Cart & Orders Use Cases (Business Rules & Integrity)', () => {
  let cartRepo: InMemoryCartRepository;
  let orderRepo: InMemoryOrderRepository;
  let mockProdRepo: Partial<ProductRepository>;
  let cartService: CartService;
  let ordersService: OrdersService;

  const mockProduct = Product.create({
    name: 'TypeScript Mastery',
    slug: 'typescript-mastery',
    description: 'Curso avançado',
    price: 9900, // R$ 99,00 em centavos
    imageUrl: 'https://test.com/img.png',
    fileKey: 'curso-ts.zip',
    categoryId: 'cat-1',
    isActive: true,
  });

  beforeEach(() => {
    cartRepo = new InMemoryCartRepository();
    orderRepo = new InMemoryOrderRepository();
    mockProdRepo = {
      findById: async (id: string) => (id === mockProduct.id ? mockProduct : null),
    };
    cartService = new CartService(cartRepo, mockProdRepo as ProductRepository);
    ordersService = new OrdersService(
      orderRepo,
      cartRepo,
      mockProdRepo as ProductRepository,
    );
  });

  it('deve adicionar produto digital ao carrinho', async () => {
    const cart = await cartService.addItem('user-1', mockProduct.id);
    expect(cart.items.length).toBe(1);
    expect(cart.items[0].productId).toBe(mockProduct.id);
  });

  it('não deve permitir adicionar produto que o usuário já possui (Prevenção de compra duplicada)', async () => {
    cartRepo.ownedProducts.add(`user-1:${mockProduct.id}`);

    await expect(cartService.addItem('user-1', mockProduct.id)).rejects.toThrow(
      ConflictException,
    );
  });

  it('deve criar um pedido a partir do carrinho preservando snapshot de preço em centavos e esvaziar carrinho', async () => {
    await cartService.addItem('user-2', mockProduct.id);

    const order = await ordersService.createOrderFromCart('user-2');

    expect(order).toBeDefined();
    expect(order.userId).toBe('user-2');
    expect(order.totalAmount).toBe(9900); // 9900 centavos
    expect(order.status).toBe(OrderStatus.PENDING);
    expect(order.items.length).toBe(1);
    expect(order.items[0].productName).toBe('TypeScript Mastery');
    expect(order.items[0].unitPrice).toBe(9900);

    // O carrinho deve ser limpo após o checkout
    const cartAfter = await cartService.getCart('user-2');
    expect(cartAfter.items.length).toBe(0);
  });

  it('deve rejeitar checkout se o carrinho estiver vazio', async () => {
    await expect(ordersService.createOrderFromCart('user-empty')).rejects.toThrow(
      BadRequestException,
    );
  });
});
