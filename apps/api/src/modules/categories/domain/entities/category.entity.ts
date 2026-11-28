import { Entity } from '../../../../shared/domain/entity.base';

export interface CategoryProps {
  name: string;
  slug: string;
  description?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Category extends Entity<CategoryProps> {
  get name(): string {
    return this.props.name;
  }

  get slug(): string {
    return this.props.slug;
  }

  get description(): string | null | undefined {
    return this.props.description;
  }

  get createdAt(): Date {
    return this.props.createdAt || new Date();
  }

  get updatedAt(): Date {
    return this.props.updatedAt || new Date();
  }

  public static create(props: CategoryProps, id?: string): Category {
    return new Category(
      {
        ...props,
        createdAt: props.createdAt || new Date(),
        updatedAt: props.updatedAt || new Date(),
      },
      id,
    );
  }
}
