import { Order } from '../entities/order.entity';

export interface OrderRepository {
  create(order: Order): Promise<Order>;
  findById(id: string): Promise<Order | null>;
  findByUserId(userId: string): Promise<Order[]>;
  updateStatus(order: Order): Promise<void>;
}

export const ORDER_REPOSITORY_TOKEN = Symbol('OrderRepository');
