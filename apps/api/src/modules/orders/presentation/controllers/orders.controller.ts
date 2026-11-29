import { Controller, Get, Post, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { OrdersService } from '../../application/services/orders.service';
import { JwtAuthGuard } from '../../../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../../../common/decorators/current-user.decorator';

@ApiTags('Orders')
@Controller('orders')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post('checkout')
  @ApiOperation({ summary: 'Criar pedido a partir do carrinho atual do usuário' })
  @ApiResponse({ status: 201, description: 'Pedido criado com sucesso' })
  @ApiResponse({ status: 400, description: 'Carrinho vazio ou produto indisponível' })
  @ApiResponse({ status: 409, description: 'Produto digital já adquirido anteriormente' })
  async checkout(@CurrentUser('userId') userId: string) {
    const order = await this.ordersService.createOrderFromCart(userId);
    return {
      id: order.id,
      userId: order.userId,
      totalAmount: order.totalAmount,
      status: order.status,
      items: order.items.map((i) => ({
        id: i.id,
        productId: i.productId,
        productName: i.productName,
        unitPrice: i.unitPrice,
        quantity: i.quantity,
        subtotal: i.subtotal,
      })),
      createdAt: order.createdAt,
    };
  }

  @Get()
  @ApiOperation({ summary: 'Listar histórico de compras/pedidos do usuário' })
  @ApiResponse({ status: 200, description: 'Histórico de pedidos retornado' })
  async listOrders(@CurrentUser('userId') userId: string) {
    const orders = await this.ordersService.listUserOrders(userId);
    return orders.map((o) => ({
      id: o.id,
      totalAmount: o.totalAmount,
      status: o.status,
      itemsCount: o.items.length,
      createdAt: o.createdAt,
    }));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obter detalhes de um pedido específico do usuário' })
  @ApiResponse({ status: 200, description: 'Detalhes completos do pedido' })
  @ApiResponse({ status: 404, description: 'Pedido não encontrado' })
  async getOrder(
    @CurrentUser('userId') userId: string,
    @Param('id') orderId: string,
  ) {
    const order = await this.ordersService.getOrderById(orderId, userId);
    return {
      id: order.id,
      totalAmount: order.totalAmount,
      status: order.status,
      items: order.items.map((i) => ({
        id: i.id,
        productId: i.productId,
        productName: i.productName,
        unitPrice: i.unitPrice,
        quantity: i.quantity,
        subtotal: i.subtotal,
      })),
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    };
  }
}
