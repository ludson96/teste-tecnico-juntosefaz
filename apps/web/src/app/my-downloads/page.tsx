'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Download, PackageCheck, ArrowRight, FileText, Clock, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/auth-context';
import { apiFetch } from '@/lib/api';

interface DownloadableProduct {
  productId: string;
  productName: string;
  fileKey: string;
  grantedAt: string;
}

export default function MyDownloadsPage() {
  const { user, loading: authLoading } = useAuth();
  const [items, setItems] = useState<DownloadableProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    apiFetch<DownloadableProduct[]>('/downloads/my-products')
      .then((data) => setItems(data))
      .catch((err) => setErrorMsg(err.message || 'Erro ao carregar downloads'))
      .finally(() => setLoading(false));
  }, [user]);

  const handleDownload = async (productId: string, filename: string) => {
    const token = localStorage.getItem('@digitalhub:token');
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333/api';

    try {
      setDownloadingId(productId);
      const res = await fetch(`${apiUrl}/downloads/${productId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error('Falha ao baixar o arquivo. Verifique sua conexão.');
      }

      // Trata o stream recebido e força o download local no navegador
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err: any) {
      alert(err.message || 'Erro durante o download');
    } finally {
      setDownloadingId(null);
    }
  };

  if (authLoading || (loading && user)) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-4xl animate-pulse space-y-4">
        <div className="h-8 bg-muted rounded w-48 mb-6" />
        <div className="h-24 bg-muted rounded-xl" />
        <div className="h-24 bg-muted rounded-xl" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-16 text-center max-w-md">
        <PackageCheck className="mx-auto h-12 w-12 text-muted-foreground mb-3" />
        <h2 className="text-xl font-bold">Faça login para acessar seus downloads</h2>
        <Link href="/login?redirect=/my-downloads" className="inline-block mt-4">
          <Button>Entrar na Conta</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Meus Downloads Liberados</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Todos os produtos digitais com pagamento confirmado ficam disponíveis aqui para download imediato.
        </p>
      </div>

      {errorMsg && (
        <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 text-destructive text-sm rounded-xl flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {items.length === 0 ? (
        <div className="text-center py-16 border rounded-xl bg-card">
          <PackageCheck className="mx-auto h-12 w-12 text-muted-foreground/40 mb-3" />
          <h3 className="text-lg font-semibold">Nenhum produto liberado ainda</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-sm mx-auto">
            Assim que você concluir uma compra e o pagamento for aprovado, seus arquivos aparecerão aqui.
          </p>
          <Link href="/catalog" className="inline-block mt-6">
            <Button className="gap-2">
              Explorar Catálogo <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <Card key={item.productId} className="flex flex-col sm:flex-row items-center justify-between p-5 gap-4 shadow-sm hover:border-primary/40 transition-colors">
              <div className="flex items-center gap-4 text-center sm:text-left">
                <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-foreground">{item.productName}</h3>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mt-1">
                    <Badge variant="secondary" className="text-[10px]">Acesso Concedido</Badge>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {new Date(item.grantedAt).toLocaleDateString('pt-BR')}
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground/80">({item.fileKey})</span>
                  </div>
                </div>
              </div>

              <Button
                onClick={() => handleDownload(item.productId, item.fileKey)}
                disabled={downloadingId === item.productId}
                className="gap-2 shrink-0 w-full sm:w-auto font-semibold"
                size="sm"
              >
                <Download className="h-4 w-4" />
                {downloadingId === item.productId ? 'Baixando...' : 'Baixar Arquivo'}
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
