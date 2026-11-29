import { Controller, Get, Post, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { CartService } from '../../application/services/cart.service';
import { AddToCartDto } from '../dto/cart.dto';
import { JwtAuthGuard } from '../../../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../../../common/decorators/current-user.decorator';

@ApiTags('Cart')
@Controller('cart')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  @ApiOperation({ summary: 'Obter carrinho do usuário autenticado' })
  @ApiResponse({ status: 200, description: 'Carrinho retornado com sucesso' })
  async getCart(@CurrentUser('userId') userId: string) {
    const cart = await this.cartService.getCart(userId);
    return {
      id: cart.id,
      userId: cart.userId,
      items: cart.items.map((i) => ({
        productId: i.productId,
        productName: i.productName,
        unitPrice: i.unitPrice,
        quantity: i.quantity,
        imageUrl: i.imageUrl,
        subtotal: (i.unitPrice || 0) * i.quantity,
      })),
      totalAmount: cart.totalAmount,
    };
  }

  @Post('items')
  @ApiOperation({ summary: 'Adicionar produto digital ao carrinho' })
  @ApiResponse({ status: 201, description: 'Item adicionado ao carrinho' })
  @ApiResponse({ status: 409, description: 'Usuário já possui acesso a este produto digital' })
  async addItem(@CurrentUser('userId') userId: string, @Body() dto: AddToCartDto) {
    const cart = await this.cartService.addItem(userId, dto.productId);
    return {
      id: cart.id,
      itemsCount: cart.items.length,
      totalAmount: cart.totalAmount,
    };
  }

  @Delete('items/:productId')
  @ApiOperation({ summary: 'Remover produto do carrinho' })
  @ApiResponse({ status: 200, description: 'Item removido com sucesso' })
  async removeItem(
    @CurrentUser('userId') userId: string,
    @Param('productId') productId: string,
  ) {
    const cart = await this.cartService.removeItem(userId, productId);
    return {
      id: cart.id,
      itemsCount: cart.items.length,
      totalAmount: cart.totalAmount,
    };
  }

  @Delete()
  @ApiOperation({ summary: 'Limpar todos os itens do carrinho' })
  @ApiResponse({ status: 200, description: 'Carrinho esvaziado com sucesso' })
  async clearCart(@CurrentUser('userId') userId: string) {
    await this.cartService.clearCart(userId);
    return { message: 'Carrinho esvaziado com sucesso' };
  }
}
