import { Entity } from '../../../../shared/domain/entity.base';

export interface CartItemProps {
  cartId: string;
  productId: string;
  quantity: number;
  productName?: string;
  unitPrice?: number; // em centavos
  imageUrl?: string;
}

export class CartItem extends Entity<CartItemProps> {
  get cartId(): string {
    return this.props.cartId;
  }

  get productId(): string {
    return this.props.productId;
  }

  get quantity(): number {
    return this.props.quantity;
  }

  get productName(): string | undefined {
    return this.props.productName;
  }

  get unitPrice(): number | undefined {
    return this.props.unitPrice;
  }

  get imageUrl(): string | undefined {
    return this.props.imageUrl;
  }

  public static create(props: CartItemProps, id?: string): CartItem {
    return new CartItem(
      {
        ...props,
        quantity: 1, // Para produto digital perpétuo, a quantidade é sempre 1
      },
      id,
    );
  }
}

export interface CartProps {
  userId: string;
  items: CartItem[];
  createdAt?: Date;
  updatedAt?: Date;
}

export class Cart extends Entity<CartProps> {
  get userId(): string {
    return this.props.userId;
  }

  get items(): CartItem[] {
    return this.props.items;
  }

  get totalAmount(): number {
    return this.props.items.reduce((acc, item) => acc + (item.unitPrice || 0) * item.quantity, 0);
  }

  public addItem(item: CartItem): void {
    const existing = this.props.items.find((i) => i.productId === item.productId);
    if (!existing) {
      this.props.items.push(item);
    }
    this.props.updatedAt = new Date();
  }

  public removeItem(productId: string): void {
    this.props.items = this.props.items.filter((i) => i.productId !== productId);
    this.props.updatedAt = new Date();
  }

  public clear(): void {
    this.props.items = [];
    this.props.updatedAt = new Date();
  }

  public static create(props: CartProps, id?: string): Cart {
    return new Cart(
      {
        ...props,
        items: props.items || [],
        createdAt: props.createdAt || new Date(),
        updatedAt: props.updatedAt || new Date(),
      },
      id,
    );
  }
}
