'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Check, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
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
  const { addItem } = useCart();
  const { user } = useAuth();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      window.location.href = '/login?redirect=' + encodeURIComponent(`/products/${product.slug}`);
      return;
    }

    try {
      setAdding(true);
      setErrorMsg(null);
      await addItem(product.id);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err: any) {
      setErrorMsg(err.message || 'Erro ao adicionar item');
      setTimeout(() => setErrorMsg(null), 3000);
    } finally {
      setAdding(false);
    }
  };

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-200 hover:shadow-md hover:border-primary/50 group">
      <Link href={`/products/${product.slug}`} className="block relative aspect-video overflow-hidden bg-muted">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
        />
        {product.categoryName && (
          <Badge className="absolute top-2.5 left-2.5 shadow-sm" variant="secondary">
            {product.categoryName}
          </Badge>
        )}
      </Link>

      <CardHeader className="p-4 flex-1">
        <Link href={`/products/${product.slug}`}>
          <CardTitle className="text-base line-clamp-1 group-hover:text-primary transition-colors">
            {product.name}
          </CardTitle>
        </Link>
        <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
          {product.description}
        </p>
      </CardHeader>

      <CardContent className="p-4 pt-0">
        <div className="flex items-baseline justify-between">
          <span className="text-lg font-bold text-foreground">
            {formatCurrency(product.price)}
          </span>
          <span className="text-[11px] text-muted-foreground">Acesso Vitalício</span>
        </div>
        {errorMsg && (
          <p className="text-xs text-destructive mt-1.5 font-medium">{errorMsg}</p>
        )}
      </CardContent>

      <CardFooter className="p-4 pt-0 flex gap-2">
        <Link href={`/products/${product.slug}`} className="flex-1">
          <Button variant="outline" size="sm" className="w-full gap-1.5 text-xs">
            <Eye className="h-3.5 w-3.5" /> Detalhes
          </Button>
        </Link>
        <Button
          size="sm"
          className="flex-1 gap-1.5 text-xs"
          onClick={handleAddToCart}
          disabled={adding}
        >
          {added ? (
            <>
              <Check className="h-3.5 w-3.5 text-green-500" /> Adicionado
            </>
          ) : (
            <>
              <ShoppingCart className="h-3.5 w-3.5" /> Comprar
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};
