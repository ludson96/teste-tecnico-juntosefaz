'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Check, Eye, Trash2, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';
import { useCart } from '@/contexts/cart-context';
import { useAuth } from '@/contexts/auth-context';

export interface ProductItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryName?: string;
  categoryId: string;
}

interface ProductCardProps {
  product: ProductItem;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem, removeItem, isProductPurchased, isInCart } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const purchased = isProductPurchased(product.id);
  const inCart = isInCart(product.id);

  const handleCartClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      window.location.href = '/login?redirect=' + encodeURIComponent(`/products/${product.slug}`);
      return;
    }

    try {
      setLoading(true);
      setErrorMsg(null);
      if (inCart) {
        await removeItem(product.id);
      } else {
        await addItem(product.id);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Erro ao atualizar carrinho');
      setTimeout(() => setErrorMsg(null), 3000);
    } finally {
      setLoading(false);
    }
  };

  // Cálculo ilustrativo de parcelamento estilo Mercado Livre
  const installments = 6;
  const installmentValue = (product.price / 100 / installments).toFixed(2).replace('.', ',');

  return (
    <Card className="flex flex-col overflow-hidden bg-card rounded-lg border border-border/80 shadow-sm transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 group">
      {/* Imagem do Produto */}
      <Link href={`/products/${product.slug}`} className="block relative aspect-[4/3] overflow-hidden bg-white border-b border-border/40 p-2">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="object-contain w-full h-full transition-transform duration-300 group-hover:scale-105"
        />
        {product.categoryName && (
          <Badge className="absolute top-2 left-2 shadow-xs bg-slate-900/80 hover:bg-slate-900 text-[10px] uppercase font-bold tracking-wider" variant="secondary">
            {product.categoryName}
          </Badge>
        )}
      </Link>

      {/* Conteúdo com Tipografia e Preços estilo Mercado Livre */}
      <CardHeader className="p-4 pb-2 flex-1 space-y-1.5">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
          <Zap className="h-3 w-3 fill-emerald-600 dark:fill-emerald-400" />
          <span>ENTREGA IMEDIATA FULL</span>
        </div>

        <Link href={`/products/${product.slug}`} className="block">
          <h3 className="text-sm font-normal text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
            {product.name}
          </h3>
        </Link>
      </CardHeader>

      <CardContent className="p-4 pt-0 space-y-1">
        {/* Bloco de Preço */}
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-light text-foreground tracking-tight">
              {formatCurrency(product.price)}
            </span>
            <span className="text-xs font-semibold text-emerald-600">
              15% OFF
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            em <span className="text-emerald-600 font-medium">{installments}x de R$ {installmentValue} sem juros</span>
          </p>
        </div>

        <div className="pt-1">
          <span className="inline-block text-[11px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">
            Download Instantâneo
          </span>
        </div>

        {errorMsg && (
          <p className="text-xs text-destructive mt-1 font-medium">{errorMsg}</p>
        )}
      </CardContent>

      <CardFooter className="p-4 pt-2 flex gap-2 border-t border-border/40 bg-muted/10">
        <Link href={`/products/${product.slug}`} className="flex-1">
          <Button variant="outline" size="sm" className="w-full gap-1 text-xs font-medium h-9">
            <Eye className="h-3.5 w-3.5" /> Detalhes
          </Button>
        </Link>
        <Button
          size="sm"
          className="flex-1 gap-1.5 text-xs font-semibold h-9 transition-colors"
          onClick={handleCartClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          disabled={loading || purchased}
          variant={purchased ? "secondary" : inCart ? (isHovered ? "destructive" : "secondary") : "default"}
        >
          {purchased ? (
            <>
              <Check className="h-3.5 w-3.5 text-muted-foreground" /> Já Comprado
            </>
          ) : inCart ? (
            isHovered ? (
              <>
                <Trash2 className="h-3.5 w-3.5" /> Remover
              </>
            ) : (
              <>
                <Check className="h-3.5 w-3.5 text-green-500" /> Adicionado
              </>
            )
          ) : (
            <>
              <ShoppingCart className="h-3.5 w-3.5" /> Adicionar
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};
