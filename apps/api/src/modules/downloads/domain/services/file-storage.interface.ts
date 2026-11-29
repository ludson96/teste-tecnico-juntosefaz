import { Stream } from 'stream';

export interface StorageFile {
  stream: Stream;
  filename: string;
  mimeType: string;
  size?: number;
}

export interface FileStorageService {
  getFile(fileKey: string): Promise<StorageFile>;
  fileExists(fileKey: string): Promise<boolean>;
}

export const FILE_STORAGE_SERVICE_TOKEN = Symbol('FileStorageService');
