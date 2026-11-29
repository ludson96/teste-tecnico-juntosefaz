import { PaymentMethod, PaymentStatus } from '../entities/payment.entity';

export interface CreateGatewayPaymentInput {
  orderId: string;
  amount: number; // Em centavos
  customer: {
    name: string;
    email: string;
  };
  paymentMethod: PaymentMethod;
  creditCard?: {
    holderName: string;
    numberLast4: string; // Apenas os 4 últimos dígitos por segurança
    token?: string;
  };
}

export interface GatewayPaymentResult {
  externalId: string;
  status: PaymentStatus;
  amount: number;
  qrCodePix?: string;
  barcodeBoleto?: string;
  checkoutUrl?: string;
  rawResponse?: any;
}

export interface PaymentGateway {
  createPayment(input: CreateGatewayPaymentInput): Promise<GatewayPaymentResult>;
  getPayment(externalId: string): Promise<GatewayPaymentResult>;
  verifyWebhookSignature(payload: any, signature?: string): boolean;
}

export const PAYMENT_GATEWAY_TOKEN = Symbol('PaymentGateway');
