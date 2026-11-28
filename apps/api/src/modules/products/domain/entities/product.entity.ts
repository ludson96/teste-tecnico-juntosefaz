import { Entity } from '../../../../shared/domain/entity.base';

export interface ProductProps {
  name: string;
  slug: string;
  description: string;
  price: number; // Inteiro em centavos (ex: 4990 = R$ 49,90)
  imageUrl: string;
  fileKey: string;
  categoryId: string;
  isActive: boolean;
  categoryName?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Product extends Entity<ProductProps> {
  get name(): string {
    return this.props.name;
  }

  get slug(): string {
    return this.props.slug;
  }

  get description(): string {
    return this.props.description;
  }

  get price(): number {
    return this.props.price;
  }

  get imageUrl(): string {
    return this.props.imageUrl;
  }

  get fileKey(): string {
    return this.props.fileKey;
  }

  get categoryId(): string {
    return this.props.categoryId;
  }

  get categoryName(): string | undefined {
    return this.props.categoryName;
  }

  get isActive(): boolean {
    return this.props.isActive;
  }

  get createdAt(): Date {
    return this.props.createdAt || new Date();
  }

  get updatedAt(): Date {
    return this.props.updatedAt || new Date();
  }

  public activate(): void {
    this.props.isActive = true;
    this.props.updatedAt = new Date();
  }

  public deactivate(): void {
    this.props.isActive = false;
    this.props.updatedAt = new Date();
  }

  public update(props: Partial<Omit<ProductProps, 'createdAt' | 'updatedAt'>>): void {
    if (props.name) this.props.name = props.name;
    if (props.slug) this.props.slug = props.slug;
    if (props.description) this.props.description = props.description;
    if (props.price !== undefined) this.props.price = props.price;
    if (props.imageUrl) this.props.imageUrl = props.imageUrl;
    if (props.fileKey) this.props.fileKey = props.fileKey;
    if (props.categoryId) this.props.categoryId = props.categoryId;
    if (props.isActive !== undefined) this.props.isActive = props.isActive;
    this.props.updatedAt = new Date();
  }

  public static create(props: ProductProps, id?: string): Product {
    if (props.price < 0 || !Number.isInteger(props.price)) {
      throw new Error('O preço do produto deve ser um valor inteiro positivo em centavos');
    }

    return new Product(
      {
        ...props,
        isActive: props.isActive !== undefined ? props.isActive : true,
        createdAt: props.createdAt || new Date(),
        updatedAt: props.updatedAt || new Date(),
      },
      id,
    );
  }
}
