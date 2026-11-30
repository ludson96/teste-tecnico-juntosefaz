'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ShoppingCart, Check, ShieldCheck, Download, Zap, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';
import { apiFetch } from '@/lib/api';
import { useCart } from '@/contexts/cart-context';
import { useAuth } from '@/contexts/auth-context';
import { ProductItem } from '@/components/product-card';

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const router = useRouter();
  const { user } = useAuth();
  const { addItem, removeItem, isProductPurchased, isInCart } = useCart();

  const [product, setProduct] = useState<ProductItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const purchased = product ? isProductPurchased(product.id) : false;
  const inCart = product ? isInCart(product.id) : false;

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    apiFetch<ProductItem>(`/products/${slug}`)
      .then((data) => setProduct(data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleCartClick = async () => {
    if (!product) return;
    if (!user) {
      router.push(`/login?redirect=/products/${product.slug}`);
      return;
    }

    try {
      setActionLoading(true);
      setErrorMsg(null);
      if (inCart) {
        await removeItem(product.id);
      } else {
        await addItem(product.id);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Erro ao atualizar carrinho');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-5xl animate-pulse space-y-6">
        <div className="h-6 bg-muted rounded w-24" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="aspect-video bg-muted rounded-xl" />
          <div className="space-y-4">
            <div className="h-8 bg-muted rounded w-3/4" />
            <div className="h-6 bg-muted rounded w-1/4" />
            <div className="h-24 bg-muted rounded" />
            <div className="h-10 bg-muted rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center max-w-md">
        <h2 className="text-2xl font-bold">Produto não encontrado</h2>
        <p className="text-muted-foreground mt-2 text-sm">
          O produto que você procura pode ter sido desativado ou o link está incorreto.
        </p>
        <Link href="/catalog" className="inline-block mt-6">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Voltar ao Catálogo
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <Link href="/catalog" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-3.5 w-3.5" /> Voltar para o catálogo
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Imagem do Produto */}
        <div className="overflow-hidden rounded-xl border bg-muted shadow-sm aspect-video relative">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {product.categoryName && (
            <Badge className="absolute top-4 left-4 shadow-sm" variant="secondary">
              {product.categoryName}
            </Badge>
          )}
        </div>

        {/* Informações de Compra */}
        <div className="flex flex-col space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              {product.name}
            </h1>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-primary">
                {formatCurrency(product.price)}
              </span>
              <span className="text-xs text-muted-foreground">Pagamento único · Acesso perpétuo</span>
            </div>
          </div>

          <div className="border-t border-b py-4">
            <h3 className="text-sm font-semibold mb-2">Sobre este material digital:</h3>
            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>

          {/* Garantias & Benefícios */}
          <div className="grid grid-cols-2 gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <Download className="h-4 w-4 text-primary shrink-0" />
              <span>Download imediato após aprovação</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
              <span>Garantia de acesso perpétuo</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-primary shrink-0" />
              <span>PIX, Boleto e Cartão de Crédito</span>
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 bg-destructive/10 border border-destructive/20 text-destructive text-xs rounded-lg">
              {errorMsg}
            </div>
          )}

          {/* Botão de Ação */}
          <div className="pt-2">
            {purchased ? (
              <div className="space-y-3">
                <Button
                  size="lg"
                  className="w-full gap-2 text-base font-semibold shadow-md cursor-not-allowed opacity-80"
                  disabled
                  variant="secondary"
                >
                  <Check className="h-5 w-5 text-green-600" /> Produto Já Adquirido
                </Button>
                <Link href="/my-downloads" className="block">
                  <Button variant="outline" size="lg" className="w-full gap-2 border-primary/40 text-primary hover:bg-primary/5">
                    <Download className="h-4 w-4" /> Ir para Meus Downloads
                  </Button>
                </Link>
              </div>
            ) : (
              <Button
                size="lg"
                className="w-full gap-2 text-base font-semibold shadow-md transition-colors"
                onClick={handleCartClick}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                disabled={actionLoading}
                variant={inCart ? (isHovered ? "destructive" : "secondary") : "default"}
              >
                {inCart ? (
                  isHovered ? (
                    <>
                      <Trash2 className="h-5 w-5" /> Remover do carrinho
                    </>
                  ) : (
                    <>
                      <Check className="h-5 w-5 text-green-500" /> Adicionado
                    </>
                  )
                ) : (
                  <>
                    <ShoppingCart className="h-5 w-5" /> Adicionar ao Carrinho
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
