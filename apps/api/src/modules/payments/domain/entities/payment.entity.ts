import { Entity } from '../../../../shared/domain/entity.base';

export enum PaymentStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  DECLINED = 'DECLINED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
  EXPIRED = 'EXPIRED',
}

export enum PaymentMethod {
  CREDIT_CARD = 'CREDIT_CARD',
  PIX = 'PIX',
  BOLETO = 'BOLETO',
}

export interface PaymentProps {
  orderId: string;
  gateway: string;
  externalId?: string | null;
  amount: number; // Centavos inteiros
  status: PaymentStatus;
  paymentMethod: PaymentMethod;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Payment extends Entity<PaymentProps> {
  get orderId(): string {
    return this.props.orderId;
  }
  get gateway(): string {
    return this.props.gateway;
  }
  get externalId(): string | null | undefined {
    return this.props.externalId;
  }
  get amount(): number {
    return this.props.amount;
  }
  get status(): PaymentStatus {
    return this.props.status;
  }
  get paymentMethod(): PaymentMethod {
    return this.props.paymentMethod;
  }
  get createdAt(): Date {
    return this.props.createdAt || new Date();
  }
  get updatedAt(): Date {
    return this.props.updatedAt || new Date();
  }

  public setExternalId(externalId: string): void {
    this.props.externalId = externalId;
    this.props.updatedAt = new Date();
  }

  public markAsApproved(): void {
    // Transição idempotente: pagamento aprovado não pode voltar para pendente
    if (this.props.status === PaymentStatus.APPROVED) return;
    this.props.status = PaymentStatus.APPROVED;
    this.props.updatedAt = new Date();
  }

  public markAsDeclined(): void {
    if (this.props.status === PaymentStatus.APPROVED) return;
    this.props.status = PaymentStatus.DECLINED;
    this.props.updatedAt = new Date();
  }

  public markAsFailed(): void {
    if (this.props.status === PaymentStatus.APPROVED) return;
    this.props.status = PaymentStatus.FAILED;
    this.props.updatedAt = new Date();
  }

  public isApproved(): boolean {
    return this.props.status === PaymentStatus.APPROVED;
  }

  public static create(props: PaymentProps, id?: string): Payment {
    return new Payment(
      {
        ...props,
        gateway: props.gateway || 'JUNTOS_SE_FAZ',
        status: props.status || PaymentStatus.PENDING,
        createdAt: props.createdAt || new Date(),
        updatedAt: props.updatedAt || new Date(),
      },
      id,
    );
  }
}
