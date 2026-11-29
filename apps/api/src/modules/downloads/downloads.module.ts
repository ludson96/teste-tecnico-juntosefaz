import { Module } from '@nestjs/common';
import { PrismaDownloadAccessRepository } from './infrastructure/repositories/prisma-download-access.repository';
import { DOWNLOAD_ACCESS_REPOSITORY_TOKEN } from './domain/repositories/download-access.repository.interface';
import { LocalFileStorageService } from './infrastructure/storage/local-file-storage.service';
import { FILE_STORAGE_SERVICE_TOKEN } from './domain/services/file-storage.interface';
import { DownloadsService } from './application/services/downloads.service';
import { DownloadsController } from './presentation/controllers/downloads.controller';
import { ProductsModule } from '../products/products.module';
import { PRODUCT_REPOSITORY_TOKEN } from '../products/domain/repositories/product.repository.interface';

@Module({
  imports: [ProductsModule],
  controllers: [DownloadsController],
  providers: [
    PrismaDownloadAccessRepository,
    {
      provide: DOWNLOAD_ACCESS_REPOSITORY_TOKEN,
      useExisting: PrismaDownloadAccessRepository,
    },
    LocalFileStorageService,
    {
      provide: FILE_STORAGE_SERVICE_TOKEN,
      useExisting: LocalFileStorageService,
    },
    {
      provide: DownloadsService,
      useFactory: (accessRepo, storageService, prodRepo) =>
        new DownloadsService(accessRepo, storageService, prodRepo),
      inject: [
        DOWNLOAD_ACCESS_REPOSITORY_TOKEN,
        FILE_STORAGE_SERVICE_TOKEN,
        PRODUCT_REPOSITORY_TOKEN,
      ],
    },
  ],
  exports: [DOWNLOAD_ACCESS_REPOSITORY_TOKEN, DownloadsService],
})
export class DownloadsModule {}
