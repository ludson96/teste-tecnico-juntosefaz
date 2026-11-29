import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { ProductsService } from '../../application/services/products.service';
import { CreateProductDto, QueryProductsDto } from '../dto/product.dto';
import { JwtAuthGuard } from '../../../../common/guards/jwt-auth.guard';
import { RolesGuard, Roles } from '../../../../common/guards/roles.guard';
import { UserRole } from '../../../users/domain/entities/user.entity';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar catálogo de produtos com filtros e paginação (Público)' })
  @ApiResponse({ status: 200, description: 'Lista paginada de produtos' })
  async findAll(@Query() query: QueryProductsDto) {
    const result = await this.productsService.findAll({
      ...query,
      isActive: true, // Apenas produtos ativos no catálogo público
    });

    return {
      items: result.items.map((p) => ({
        id: p.id,
        name: p.name,
        slug: p.slug,
        description: p.description,
        price: p.price,
        imageUrl: p.imageUrl,
        categoryId: p.categoryId,
        categoryName: p.categoryName,
        createdAt: p.createdAt,
      })),
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
    };
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Obter detalhes de um produto pelo slug (Público)' })
  @ApiResponse({ status: 200, description: 'Detalhes do produto' })
  @ApiResponse({ status: 404, description: 'Produto não encontrado' })
  async findBySlug(@Param('slug') slug: string) {
    const p = await this.productsService.findBySlug(slug);
    return {
      id: p.id,
      name: p.name,
      slug: p.slug,
      description: p.description,
      price: p.price,
      imageUrl: p.imageUrl,
      categoryId: p.categoryId,
      categoryName: p.categoryName,
      createdAt: p.createdAt,
    };
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Cadastrar novo produto digital (Apenas Administradores)' })
  @ApiResponse({ status: 201, description: 'Produto criado com sucesso' })
  @ApiResponse({ status: 403, description: 'Acesso restrito para administradores' })
  async create(@Body() dto: CreateProductDto) {
    const p = await this.productsService.create(dto);
    return {
      id: p.id,
      name: p.name,
      slug: p.slug,
      description: p.description,
      price: p.price,
      imageUrl: p.imageUrl,
      fileKey: p.fileKey,
      categoryId: p.categoryId,
      isActive: p.isActive,
      createdAt: p.createdAt,
    };
  }
}
