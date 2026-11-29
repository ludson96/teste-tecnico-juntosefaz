import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../common/prisma/prisma.service';
import { DownloadAccessRepository } from '../../domain/repositories/download-access.repository.interface';

@Injectable()
export class PrismaDownloadAccessRepository implements DownloadAccessRepository {
  constructor(private readonly prisma: PrismaService) {}

  async hasAccess(userId: string, productId: string): Promise<boolean> {
    const record = await this.prisma.digitalProductAccess.findUnique({
      where: {
        userId_productId: {
          userId,
          productId,
        },
      },
    });
    return !!record;
  }

  async getUserDownloads(userId: string) {
    const records = await this.prisma.digitalProductAccess.findMany({
      where: { userId },
      include: {
        product: true,
      },
      orderBy: { grantedAt: 'desc' },
    });

    return records.map((r) => ({
      productId: r.productId,
      productName: r.product.name,
      fileKey: r.product.fileKey,
      grantedAt: r.grantedAt,
    }));
  }
}
