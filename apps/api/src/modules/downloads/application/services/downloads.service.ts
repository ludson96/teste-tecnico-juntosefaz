import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { DownloadAccessRepository } from '../../domain/repositories/download-access.repository.interface';
import { FileStorageService, StorageFile } from '../../domain/services/file-storage.interface';
import { ProductRepository } from '../../../products/domain/repositories/product.repository.interface';

export class DownloadsService {
  constructor(
    private readonly downloadAccessRepository: DownloadAccessRepository,
    private readonly fileStorageService: FileStorageService,
    private readonly productRepository: ProductRepository,
  ) {}

  async listMyDownloads(userId: string) {
    return this.downloadAccessRepository.getUserDownloads(userId);
  }

  async getDownloadFile(userId: string, productId: string): Promise<StorageFile> {
    const product = await this.productRepository.findById(productId);
    if (!product) {
      throw new NotFoundException('Produto não encontrado');
    }

    // Regra de Segurança Crítica: Validação de Posse Autenticada
    const hasAccess = await this.downloadAccessRepository.hasAccess(userId, productId);
    if (!hasAccess) {
      throw new ForbiddenException(
        'Acesso negado: Você não possui uma compra aprovada para este produto digital.',
      );
    }

    return this.fileStorageService.getFile(product.fileKey);
  }
}
