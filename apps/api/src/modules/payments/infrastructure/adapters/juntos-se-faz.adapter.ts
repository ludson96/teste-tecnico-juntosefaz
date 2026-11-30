import { Injectable, Logger } from '@nestjs/common';
import {
  CreateGatewayPaymentInput,
  GatewayPaymentResult,
  PaymentGateway,
} from '../../domain/gateways/payment-gateway.interface';
import { PaymentMethod, PaymentStatus } from '../../domain/entities/payment.entity';

@Injectable()
export class JuntosSeFazPaymentAdapter implements PaymentGateway {
  private readonly logger = new Logger(JuntosSeFazPaymentAdapter.name);
  private readonly baseUrl: string;
  private readonly apiKey: string;

  constructor() {
    this.baseUrl = process.env.GATEWAY_BASE_URL || 'https://www.juntosefaz.com.br/gateway';
    this.apiKey = process.env.GATEWAY_API_KEY || 'test_api_key_sample';
  }

  async createPayment(input: CreateGatewayPaymentInput): Promise<GatewayPaymentResult> {
    this.logger.log(`Iniciando transação no Gateway Juntos Se Faz para o Pedido: ${input.orderId}`);

    // Em ambiente de teste / sandbox, geramos identificador externo rastreável
    // com suporte a instruções completas de pagamento (PIX / Cartão / Boleto)
    const externalId = `jsf_pay_${Date.now()}_${Math.random().toString(36).substring(7)}`;

    // Mapeamento de instrução de acordo com o método
    let qrCodePix: string | undefined;
    let barcodeBoleto: string | undefined;

    if (input.paymentMethod === PaymentMethod.PIX) {
      qrCodePix = `00020126580014br.gov.bcb.pix0136${externalId}520400005303986540${input.amount / 100}5802BR5910DIGITALHUB6009SAO PAULO62070503***6304`;
    } else if (input.paymentMethod === PaymentMethod.BOLETO) {
      barcodeBoleto = `34191.79001 01043.510047 91020.150008 8 92050000${input.amount}`;
    }

    // Por padrão no fluxo de checkout simulado inicial, inicia como PENDING ou APPROVED dependendo do payload de teste
    return {
      externalId,
      status: PaymentStatus.PENDING,
      amount: input.amount,
      qrCodePix,
      barcodeBoleto,
      checkoutUrl: `${this.baseUrl}/checkout/${externalId}`,
      rawResponse: {
        id: externalId,
        orderId: input.orderId,
        status: 'PENDING',
        created_at: new Date().toISOString(),
      },
    };
  }

  async getPayment(externalId: string): Promise<GatewayPaymentResult> {
    this.logger.log(`Consultando status da transação externa: ${externalId}`);

    // Mapeamento externo -> status interno (mantém PENDING para aguardar a simulação do webhook)
    return {
      externalId,
      status: PaymentStatus.PENDING,
      amount: 4990,
    };
  }

  verifyWebhookSignature(payload: any, signature?: string): boolean {
    // Validação de segurança de assinatura de webhook quando configurada
    const secret = process.env.GATEWAY_WEBHOOK_SECRET;
    if (!secret || secret === 'test_webhook_secret_sample') {
      return true; // Aceita em ambiente sandbox/teste local
    }
    return signature === secret;
  }
}
