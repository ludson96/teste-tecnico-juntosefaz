import { Controller, Post, Get, Body, Param, Headers, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { PaymentsService } from '../../application/services/payments.service';
import { InitiatePaymentDto, WebhookNotificationDto } from '../dto/payment.dto';
import { JwtAuthGuard } from '../../../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../../../common/decorators/current-user.decorator';

@ApiTags('Payments')
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Iniciar processo de pagamento para um pedido' })
  @ApiResponse({ status: 201, description: 'Pagamento iniciado com instruções geradas (PIX/Cartão/Boleto)' })
  @ApiResponse({ status: 404, description: 'Pedido não encontrado' })
  async initiatePayment(
    @CurrentUser('userId') userId: string,
    @Body() dto: InitiatePaymentDto,
  ) {
    return this.paymentsService.initiatePayment(userId, dto);
  }

  @Get('order/:orderId/status')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Consultar status atualizado do pagamento de um pedido' })
  @ApiResponse({ status: 200, description: 'Status retornado' })
  async getPaymentStatus(
    @CurrentUser('userId') userId: string,
    @Param('orderId') orderId: string,
  ) {
    return this.paymentsService.getPaymentStatus(orderId, userId);
  }

  @Post('webhook')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Endpoint de Webhook para notificações do Gateway de Pagamento' })
  @ApiResponse({ status: 200, description: 'Notificação recebida e processada' })
  async handleWebhook(
    @Body() payload: WebhookNotificationDto,
    @Headers('x-signature') signature?: string,
  ) {
    return this.paymentsService.handleWebhook(payload, signature);
  }
}
