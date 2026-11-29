export interface DownloadAccessRepository {
  hasAccess(userId: string, productId: string): Promise<boolean>;
  getUserDownloads(userId: string): Promise<Array<{
    productId: string;
    productName: string;
    fileKey: string;
    grantedAt: Date;
  }>>;
}

export const DOWNLOAD_ACCESS_REPOSITORY_TOKEN = Symbol('DownloadAccessRepository');
