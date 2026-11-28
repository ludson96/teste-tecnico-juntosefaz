import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Cart } from '../../domain/entities/cart.entity';
import { CartRepository } from '../../domain/repositories/cart.repository.interface';
import { ProductRepository } from '../../../products/domain/repositories/product.repository.interface';

export class CartService {
  constructor(
    private readonly cartRepository: CartRepository,
    private readonly productRepository: ProductRepository,
  ) {}

  async getCart(userId: string): Promise<Cart> {
    return this.cartRepository.findOrCreateByUserId(userId);
  }

  async addItem(userId: string, productId: string): Promise<Cart> {
    const product = await this.productRepository.findById(productId);
    if (!product || !product.isActive) {
      throw new NotFoundException('Produto indisponível ou não encontrado');
    }

    // Regra de Negócio: Não permitir adicionar produto já adquirido pelo usuário
    const alreadyOwns = await this.cartRepository.userAlreadyOwnsProduct(userId, productId);
    if (alreadyOwns) {
      throw new ConflictException(
        'Você já possui acesso a este produto digital. Acesse seu painel de compras para baixá-lo.',
      );
    }

    const cart = await this.cartRepository.findOrCreateByUserId(userId);
    await this.cartRepository.addItem(cart.id, productId);
    return this.cartRepository.findOrCreateByUserId(userId);
  }

  async removeItem(userId: string, productId: string): Promise<Cart> {
    const cart = await this.cartRepository.findOrCreateByUserId(userId);
    await this.cartRepository.removeItem(cart.id, productId);
    return this.cartRepository.findOrCreateByUserId(userId);
  }

  async clearCart(userId: string): Promise<void> {
    const cart = await this.cartRepository.findOrCreateByUserId(userId);
    await this.cartRepository.clearCart(cart.id);
  }
}
