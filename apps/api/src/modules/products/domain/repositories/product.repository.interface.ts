import { Product } from '../entities/product.entity';

export interface FindProductsFilter {
  search?: string;
  categorySlug?: string;
  categoryId?: string;
  isActive?: boolean;
  page?: number;
  limit?: number;
}

export interface PaginatedProducts {
  items: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ProductRepository {
  create(product: Product): Promise<Product>;
  update(product: Product): Promise<Product>;
  findById(id: string): Promise<Product | null>;
  findBySlug(slug: string): Promise<Product | null>;
  findAll(filter?: FindProductsFilter): Promise<PaginatedProducts>;
}

export const PRODUCT_REPOSITORY_TOKEN = Symbol('ProductRepository');
