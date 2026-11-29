import { Controller, Get, Param, Res, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { Response } from 'express';
import { DownloadsService } from '../../application/services/downloads.service';
import { JwtAuthGuard } from '../../../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../../../common/decorators/current-user.decorator';

@ApiTags('Downloads')
@Controller('downloads')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class DownloadsController {
  constructor(private readonly downloadsService: DownloadsService) {}

  @Get('my-products')
  @ApiOperation({ summary: 'Listar todos os produtos digitais com download liberado para o usuário' })
  @ApiResponse({ status: 200, description: 'Lista de produtos liberados' })
  async listMyDownloads(@CurrentUser('userId') userId: string) {
    return this.downloadsService.listMyDownloads(userId);
  }

  @Get(':productId')
  @ApiOperation({ summary: 'Baixar arquivo digital de um produto adquirido' })
  @ApiResponse({ status: 200, description: 'Download do arquivo binário' })
  @ApiResponse({ status: 403, description: 'Acesso negado (sem compra aprovada)' })
  @ApiResponse({ status: 404, description: 'Produto não encontrado' })
  async downloadProductFile(
    @CurrentUser('userId') userId: string,
    @Param('productId') productId: string,
    @Res() res: Response,
  ) {
    const file = await this.downloadsService.getDownloadFile(userId, productId);

    res.setHeader('Content-Type', file.mimeType);
    res.setHeader('Content-Disposition', `attachment; filename="${file.filename}"`);
    if (file.size) {
      res.setHeader('Content-Length', file.size.toString());
    }

    file.stream.pipe(res);
  }
}
