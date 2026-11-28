import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Order, OrderItem, OrderStatus } from '../../domain/entities/order.entity';
import { OrderRepository } from '../../domain/repositories/order.repository.interface';
import { CartRepository } from '../../../cart/domain/repositories/cart.repository.interface';
import { ProductRepository } from '../../../products/domain/repositories/product.repository.interface';

export class OrdersService {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly cartRepository: CartRepository,
    private readonly productRepository: ProductRepository,
  ) {}

  async createOrderFromCart(userId: string): Promise<Order> {
    const cart = await this.cartRepository.findOrCreateByUserId(userId);
    if (!cart.items || cart.items.length === 0) {
      throw new BadRequestException('O carrinho está vazio. Adicione produtos antes de finalizar a compra.');
    }

    // Regra de Integridade: Validar produto a produto com dados do banco (não confiar no front)
    const orderItems: OrderItem[] = [];
    let calculatedTotal = 0;

    for (const item of cart.items) {
      const product = await this.productRepository.findById(item.productId);
      if (!product || !product.isActive) {
        throw new BadRequestException(`O produto ${item.productName || item.productId} não está mais disponível.`);
      }

      // Validação de compra prévia
      const alreadyOwns = await this.cartRepository.userAlreadyOwnsProduct(userId, product.id);
      if (alreadyOwns) {
        throw new ConflictException(`Você já adquiriu o produto "${product.name}". Não é permitida compra duplicada.`);
      }

      const orderItem = OrderItem.create({
        orderId: '', // Será associado ao ID da ordem
        productId: product.id,
        productName: product.name,
        unitPrice: product.price, // Snapshot do preço oficial em centavos
        quantity: 1,
        subtotal: product.price,
      });

      orderItems.push(orderItem);
      calculatedTotal += product.price;
    }

    const order = Order.create({
      userId,
      totalAmount: calculatedTotal,
      status: OrderStatus.PENDING,
      items: orderItems,
    });

    const savedOrder = await this.orderRepository.create(order);

    // Esvazia o carrinho do usuário após criação com sucesso do pedido
    await this.cartRepository.clearCart(cart.id);

    return savedOrder;
  }

  async getOrderById(orderId: string, userId: string): Promise<Order> {
    const order = await this.orderRepository.findById(orderId);
    if (!order) {
      throw new NotFoundException('Pedido não encontrado');
    }
    if (order.userId !== userId) {
      throw new NotFoundException('Pedido não encontrado'); // Evita enumeração de pedidos de terceiros
    }
    return order;
  }

  async listUserOrders(userId: string): Promise<Order[]> {
    return this.orderRepository.findByUserId(userId);
  }
}
