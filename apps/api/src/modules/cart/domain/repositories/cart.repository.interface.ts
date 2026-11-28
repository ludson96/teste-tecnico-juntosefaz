import { Cart } from '../entities/cart.entity';

export interface CartRepository {
  findOrCreateByUserId(userId: string): Promise<Cart>;
  addItem(cartId: string, productId: string): Promise<void>;
  removeItem(cartId: string, productId: string): Promise<void>;
  clearCart(cartId: string): Promise<void>;
  userAlreadyOwnsProduct(userId: string, productId: string): Promise<boolean>;
}

export const CART_REPOSITORY_TOKEN = Symbol('CartRepository');
