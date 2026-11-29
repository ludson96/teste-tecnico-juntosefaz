import { describe, it, expect, beforeEach } from 'vitest';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { Readable } from 'stream';
import { DownloadsService } from '../src/modules/downloads/application/services/downloads.service';
import { DownloadAccessRepository } from '../src/modules/downloads/domain/repositories/download-access.repository.interface';
import { FileStorageService, StorageFile } from '../src/modules/downloads/domain/services/file-storage.interface';
import { Product } from '../src/modules/products/domain/entities/product.entity';
import { ProductRepository } from '../src/modules/products/domain/repositories/product.repository.interface';

class MockDownloadAccessRepo implements DownloadAccessRepository {
  public accessSet: Set<string> = new Set(); // userId:productId

  async hasAccess(userId: string, productId: string): Promise<boolean> {
    return this.accessSet.has(`${userId}:${productId}`);
  }

  async getUserDownloads(userId: string) {
    const list = [];
    for (const item of this.accessSet) {
      const [uId, pId] = item.split(':');
      if (uId === userId) {
        list.push({
          productId: pId,
          productName: 'E-book Teste',
          fileKey: 'ebook-teste.pdf',
          grantedAt: new Date(),
        });
      }
    }
    return list;
  }
}

class MockFileStorageService implements FileStorageService {
  async fileExists(): Promise<boolean> {
    return true;
  }

  async getFile(fileKey: string): Promise<StorageFile> {
    return {
      stream: Readable.from(['Mock stream content']),
      filename: fileKey,
      mimeType: 'application/pdf',
      size: 1024,
    };
  }
}

describe('Downloads & Protected Access Use Cases (Security)', () => {
  let accessRepo: MockDownloadAccessRepo;
  let storageService: MockFileStorageService;
  let mockProdRepo: Partial<ProductRepository>;
  let downloadsService: DownloadsService;

  const sampleProduct = Product.create({
    name: 'Clean Architecture Guide',
    slug: 'clean-architecture-guide',
    description: 'Guia definitivo',
    price: 4990,
    imageUrl: 'https://test.com/capa.jpg',
    fileKey: 'sample-ebook-clean-architecture.pdf',
    categoryId: 'cat-1',
    isActive: true,
  });

  beforeEach(() => {
    accessRepo = new MockDownloadAccessRepo();
    storageService = new MockFileStorageService();
    mockProdRepo = {
      findById: async (id: string) => (id === sampleProduct.id ? sampleProduct : null),
    };

    downloadsService = new DownloadsService(
      accessRepo,
      storageService,
      mockProdRepo as ProductRepository,
    );
  });

  it('deve liberar download de arquivo para usuário com acesso aprovado', async () => {
    accessRepo.accessSet.add(`user-123:${sampleProduct.id}`);

    const file = await downloadsService.getDownloadFile('user-123', sampleProduct.id);

    expect(file).toBeDefined();
    expect(file.filename).toBe('sample-ebook-clean-architecture.pdf');
    expect(file.mimeType).toBe('application/pdf');
  });

  it('deve bloquear download e lançar ForbiddenException para usuário sem compra aprovada', async () => {
    await expect(
      downloadsService.getDownloadFile('user-sem-compra', sampleProduct.id),
    ).rejects.toThrow(ForbiddenException);
  });

  it('deve lançar NotFoundException para produto inexistente', async () => {
    await expect(
      downloadsService.getDownloadFile('user-123', 'id-inexistente'),
    ).rejects.toThrow(NotFoundException);
  });
});
