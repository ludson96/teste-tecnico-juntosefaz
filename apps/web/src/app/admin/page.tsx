'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Shield,
  Package,
  PlusCircle,
  TrendingUp,
  ShoppingBag,
  DollarSign,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';
import { useAuth } from '@/contexts/auth-context';
import { apiFetch } from '@/lib/api';
import { Category } from '@/components/category-filter';

interface AdminProduct {
  id: string;
  name: string;
  slug: string;
  price: number;
  categoryName?: string;
  isActive: boolean;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, isAdmin, loading: authLoading } = useAuth();

  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states para criação de produto
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [priceBrl, setPriceBrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [fileKey, setFileKey] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const [prodRes, catRes] = await Promise.all([
        apiFetch<{ items: AdminProduct[] }>('/products?limit=50'),
        apiFetch<Category[]>('/categories'),
      ]);
      setProducts(prodRes.items || []);
      setCategories(catRes || []);
      if (catRes && catRes.length > 0 && !categoryId) {
        setCategoryId(catRes[0].id);
      }
    } catch {
      // Falha de carregamento tratada
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) {
      router.push('/login?redirect=/admin');
      return;
    }
    if (user && isAdmin) {
      loadData();
    }
  }, [user, isAdmin, authLoading]);

  // Geração automática de slug amigável
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setName(val);
    setSlug(
      val
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, ''),
    );
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setFeedbackMsg(null);

      // Converte preço digitado em Reais (ex: 49.90 ou 49,90) para centavos inteiros
      const cleanPrice = priceBrl.replace(',', '.');
      const priceCents = Math.round(parseFloat(cleanPrice) * 100);

      if (isNaN(priceCents) || priceCents <= 0) {
        throw new Error('Informe um preço válido maior que zero');
      }

      await apiFetch('/products', {
        method: 'POST',
        body: JSON.stringify({
          name,
          slug,
          description,
          price: priceCents,
          imageUrl: imageUrl || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600',
          fileKey: fileKey || `${slug}.zip`,
          categoryId,
          isActive: true,
        }),
      });

      setFeedbackMsg({ type: 'success', text: `Produto "${name}" cadastrado com sucesso!` });
      setName('');
      setSlug('');
      setDescription('');
      setPriceBrl('');
      setImageUrl('');
      setFileKey('');
      await loadData();
    } catch (err: any) {
      setFeedbackMsg({ type: 'error', text: err.message || 'Erro ao cadastrar produto' });
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || (loading && isAdmin)) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-6xl animate-pulse space-y-6">
        <div className="h-8 bg-muted rounded w-64 mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="h-24 bg-muted rounded-xl" />
          <div className="h-24 bg-muted rounded-xl" />
          <div className="h-24 bg-muted rounded-xl" />
          <div className="h-24 bg-muted rounded-xl" />
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="container mx-auto px-4 py-16 text-center max-w-md">
        <Shield className="mx-auto h-12 w-12 text-destructive mb-3" />
        <h2 className="text-xl font-bold">Acesso Restrito</h2>
        <p className="text-sm text-muted-foreground mt-2">
          Esta área é exclusiva para administradores da plataforma DigitalHub.
        </p>
        <Link href="/catalog" className="inline-block mt-4">
          <Button variant="outline">Voltar ao Catálogo</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl space-y-8">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-6">
        <div>
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Painel Administrativo</h1>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Gestão de catálogo, novos produtos digitais e acompanhamento de métricas.
          </p>
        </div>
        <Badge variant="secondary" className="px-3 py-1 font-semibold">
          Administrador: {user?.name}
        </Badge>
      </div>

      {/* Cards de Métricas / Indicadores Básicos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">Catálogo Ativo</span>
            <Package className="h-4 w-4 text-primary" />
          </div>
          <div className="text-2xl font-bold mt-2">{products.length}</div>
          <p className="text-[11px] text-muted-foreground mt-1">Produtos digitais cadastrados</p>
        </Card>

        <Card className="p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">Categorias</span>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </div>
          <div className="text-2xl font-bold mt-2">{categories.length}</div>
          <p className="text-[11px] text-muted-foreground mt-1">Seções temáticas ativas</p>
        </Card>

        <Card className="p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">Gateway</span>
            <DollarSign className="h-4 w-4 text-primary" />
          </div>
          <div className="text-sm font-bold mt-2 text-foreground">Juntos Se Faz</div>
          <p className="text-[11px] text-green-600 font-medium mt-1">● Ambiente de Teste Conectado</p>
        </Card>

        <Card className="p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">Downloads Privados</span>
            <ShoppingBag className="h-4 w-4 text-primary" />
          </div>
          <div className="text-2xl font-bold mt-2">Seguro</div>
          <p className="text-[11px] text-muted-foreground mt-1">Isolamento via Stream</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Formulário de Cadastro de Novo Produto */}
        <Card className="lg:col-span-1 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <PlusCircle className="h-5 w-5 text-primary" /> Novo Produto Digital
            </CardTitle>
            <CardDescription className="text-xs">
              Cadastre e disponibilize um novo material no catálogo da plataforma.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleCreateProduct}>
            <CardContent className="space-y-3 text-xs">
              {feedbackMsg && (
                <div
                  className={`p-3 rounded-lg border flex items-center gap-2 ${
                    feedbackMsg.type === 'success'
                      ? 'bg-green-500/10 border-green-500/20 text-green-700'
                      : 'bg-destructive/10 border-destructive/20 text-destructive'
                  }`}
                >
                  {feedbackMsg.type === 'success' ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0" />
                  )}
                  <span>{feedbackMsg.text}</span>
                </div>
              )}

              <div className="space-y-1">
                <label className="font-semibold text-foreground">Nome do Produto</label>
                <Input
                  placeholder="Ex: Guia de NestJS & Clean Arch"
                  value={name}
                  onChange={handleNameChange}
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-foreground">Slug (URL amigável)</label>
                <Input
                  placeholder="guia-de-nestjs-clean-arch"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-foreground">Categoria</label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-xs shadow-sm transition-colors"
                  required
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id} className="bg-card text-foreground">
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-foreground">Preço em Reais (R$)</label>
                <Input
                  placeholder="49,90"
                  value={priceBrl}
                  onChange={(e) => setPriceBrl(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-foreground">URL da Imagem de Capa</label>
                <Input
                  placeholder="https://..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-foreground">Arquivo Interno (fileKey)</label>
                <Input
                  placeholder="arquivo.pdf ou pacote.zip"
                  value={fileKey}
                  onChange={(e) => setFileKey(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-foreground">Descrição do Material</label>
                <textarea
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent p-2 text-xs shadow-sm"
                  placeholder="Descreva o que o comprador receberá..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" className="w-full mt-2 font-semibold" disabled={submitting}>
                {submitting ? 'Salvando...' : 'Cadastrar Produto'}
              </Button>
            </CardContent>
          </form>
        </Card>

        {/* Listagem de Produtos Existentes */}
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Catálogo Cadastrado ({products.length})</CardTitle>
            <CardDescription className="text-xs">
              Produtos digitais ativos disponíveis para compra.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {products.map((p) => (
              <div
                key={p.id}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3.5 rounded-lg border bg-card/60 gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-foreground">{p.name}</span>
                    <Badge variant="outline" className="text-[10px]">
                      {p.categoryName || 'Produto'}
                    </Badge>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono mt-0.5 block">
                    /{p.slug}
                  </span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                  <span className="text-sm font-bold text-primary">
                    {formatCurrency(p.price)}
                  </span>
                  <Link href={`/products/${p.slug}`} target="_blank">
                    <Button variant="ghost" size="sm" className="gap-1 text-xs">
                      Ver <ExternalLink className="h-3 w-3" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
