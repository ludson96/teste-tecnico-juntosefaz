import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';
import { PaymentMethod } from '../../domain/entities/payment.entity';

export class InitiatePaymentDto {
  @ApiProperty({ example: 'uuid-do-pedido', description: 'ID do pedido a ser pago' })
  @IsUUID('4', { message: 'O ID do pedido deve ser um UUID válido' })
  @IsNotEmpty({ message: 'O ID do pedido é obrigatório' })
  orderId: string;

  @ApiProperty({ enum: PaymentMethod, example: PaymentMethod.PIX })
  @IsEnum(PaymentMethod, { message: 'Método de pagamento inválido' })
  paymentMethod: PaymentMethod;

  @ApiProperty({ required: false, description: 'Dados adicionais de cartão de crédito quando selecionado' })
  @IsOptional()
  creditCard?: {
    holderName: string;
    numberLast4: string;
  };
}

export class WebhookNotificationDto {
  @ApiProperty({ example: 'jsf_pay_123456789' })
  @IsString()
  @IsNotEmpty()
  externalId: string;

  @ApiProperty({ example: 'APPROVED' })
  @IsString()
  @IsNotEmpty()
  status: string;

  @ApiProperty({ required: false })
  @IsOptional()
  payload?: any;
}
