import { Entity } from '../../../../shared/domain/entity.base';

export enum OrderStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  CANCELLED = 'CANCELLED',
  FAILED = 'FAILED',
}

export interface OrderItemProps {
  orderId: string;
  productId: string;
  productName: string;
  unitPrice: number; // Inteiro em centavos no momento da compra
  quantity: number;
  subtotal: number; // unitPrice * quantity
}

export class OrderItem extends Entity<OrderItemProps> {
  get orderId(): string {
    return this.props.orderId;
  }
  get productId(): string {
    return this.props.productId;
  }
  get productName(): string {
    return this.props.productName;
  }
  get unitPrice(): number {
    return this.props.unitPrice;
  }
  get quantity(): number {
    return this.props.quantity;
  }
  get subtotal(): number {
    return this.props.subtotal;
  }

  public static create(props: OrderItemProps, id?: string): OrderItem {
    return new OrderItem(
      {
        ...props,
        subtotal: props.unitPrice * props.quantity,
      },
      id,
    );
  }
}

export interface OrderProps {
  userId: string;
  totalAmount: number; // Inteiro em centavos
  status: OrderStatus;
  items: OrderItem[];
  createdAt?: Date;
  updatedAt?: Date;
}

export class Order extends Entity<OrderProps> {
  get userId(): string {
    return this.props.userId;
  }
  get totalAmount(): number {
    return this.props.totalAmount;
  }
  get status(): OrderStatus {
    return this.props.status;
  }
  get items(): OrderItem[] {
    return this.props.items;
  }
  get createdAt(): Date {
    return this.props.createdAt || new Date();
  }
  get updatedAt(): Date {
    return this.props.updatedAt || new Date();
  }

  public markAsPaid(): void {
    this.props.status = OrderStatus.PAID;
    this.props.updatedAt = new Date();
  }

  public markAsFailed(): void {
    this.props.status = OrderStatus.FAILED;
    this.props.updatedAt = new Date();
  }

  public markAsCancelled(): void {
    this.props.status = OrderStatus.CANCELLED;
    this.props.updatedAt = new Date();
  }

  public static create(props: Omit<OrderProps, 'totalAmount'> & { totalAmount?: number }, id?: string): Order {
    const totalAmount =
      props.totalAmount !== undefined
        ? props.totalAmount
        : props.items.reduce((acc, item) => acc + item.subtotal, 0);

    return new Order(
      {
        ...props,
        totalAmount,
        status: props.status || OrderStatus.PENDING,
        createdAt: props.createdAt || new Date(),
        updatedAt: props.updatedAt || new Date(),
      },
      id,
    );
  }
}
