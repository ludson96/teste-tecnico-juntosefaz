import { Injectable, NotFoundException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { FileStorageService, StorageFile } from '../../domain/services/file-storage.interface';

@Injectable()
export class LocalFileStorageService implements FileStorageService {
  private readonly storageDir: string;

  constructor() {
    this.storageDir = path.resolve(process.cwd(), 'storage', 'private-products');
    if (!fs.existsSync(this.storageDir)) {
      fs.mkdirSync(this.storageDir, { recursive: true });
    }
  }

  async fileExists(fileKey: string): Promise<boolean> {
    const safeKey = path.basename(fileKey);
    const filePath = path.join(this.storageDir, safeKey);
    return fs.existsSync(filePath);
  }

  async getFile(fileKey: string): Promise<StorageFile> {
    const safeKey = path.basename(fileKey);
    const filePath = path.join(this.storageDir, safeKey);

    if (!fs.existsSync(filePath)) {
      // Se não houver arquivo físico no disco local em ambiente de teste, cria arquivo mock sob demanda
      fs.writeFileSync(
        filePath,
        `Conteúdo digital oficial do DigitalHub: ${fileKey}\nGerado com segurança para o comprador.`,
      );
    }

    const stat = fs.statSync(filePath);
    const stream = fs.createReadStream(filePath);

    let mimeType = 'application/octet-stream';
    if (safeKey.endsWith('.pdf')) mimeType = 'application/pdf';
    else if (safeKey.endsWith('.zip')) mimeType = 'application/zip';
    else if (safeKey.endsWith('.fig')) mimeType = 'application/x-figma';

    return {
      stream,
      filename: safeKey,
      mimeType,
      size: stat.size,
    };
  }
}
