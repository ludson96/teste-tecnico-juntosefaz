'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Trash2, ShoppingBag, ArrowRight, ShieldCheck, Download } from 'lucide-react';
import { useCart } from '@/contexts/cart-context';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import { apiFetch } from '@/lib/api';

export default function CartPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { cart, removeItem, clearCart, refreshCart, loading } = useCart();
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const handleCheckout = async () => {
    if (!user) {
      router.push('/login?redirect=/cart');
      return;
    }

    try {
      setCheckingOut(true);
      setCheckoutError(null);
      const order = await apiFetch<{ id: string }>('/orders/checkout', {
        method: 'POST',
      });
      // Redireciona para a tela de pagamento do pedido criado
      router.push(`/checkout/${order.id}`);
    } catch (err: any) {
      setCheckoutError(err.message || 'Falha ao processar checkout');
    } finally {
      setCheckingOut(false);
    }
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-16 text-center max-w-md">
        <ShoppingBag className="mx-auto h-16 w-16 text-muted-foreground/50 mb-4" />
        <h2 className="text-2xl font-bold">Faça login para ver seu carrinho</h2>
        <p className="text-sm text-muted-foreground mt-2">
          Entre na sua conta para resgatar seus itens e finalizar suas compras.
        </p>
        <Link href="/login?redirect=/cart" className="inline-block mt-6">
          <Button>Entrar na Conta</Button>
        </Link>
      </div>
    );
  }

  const items = cart?.items || [];
  const totalAmount = cart?.totalAmount || 0;

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <h1 className="text-3xl font-extrabold tracking-tight mb-8">Meu Carrinho</h1>

      {checkoutError && (
        <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 text-destructive text-sm rounded-xl font-medium">
          {checkoutError}
        </div>
      )}

      {items.length === 0 ? (
        <div className="text-center py-16 border rounded-xl bg-card">
          <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground/40 mb-3" />
          <h3 className="text-lg font-semibold">Seu carrinho está vazio</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-sm mx-auto">
            Você ainda não adicionou nenhum produto digital. Explore nosso catálogo de e-books, templates e cursos.
          </p>
          <Link href="/catalog" className="inline-block mt-6">
            <Button className="gap-2">
              Explorar Catálogo <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Lista de Itens */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.productId} className="flex flex-col sm:flex-row items-center p-4 gap-4">
                {item.imageUrl && (
                  <img
                    src={item.imageUrl}
                    alt={item.productName}
                    className="w-full sm:w-28 h-20 object-cover rounded-lg bg-muted"
                  />
                )}
                <div className="flex-1 text-center sm:text-left">
                  <h4 className="font-semibold text-base">{item.productName}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Produto Digital · Quantidade: 1 (Licença Individual)
                  </p>
                  <p className="text-sm font-bold text-primary mt-2">
                    {formatCurrency(item.unitPrice)}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-destructive hover:bg-destructive/10"
                  onClick={() => removeItem(item.productId)}
                  title="Remover item"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </Card>
            ))}

            <div className="flex justify-end pt-2">
              <Button variant="ghost" size="sm" onClick={clearCart} className="text-xs text-muted-foreground">
                Esvaziar Carrinho
              </Button>
            </div>
          </div>

          {/* Resumo do Pedido */}
          <Card className="p-6">
            <CardHeader className="p-0 pb-4">
              <CardTitle className="text-lg">Resumo do Pedido</CardTitle>
            </CardHeader>
            <CardContent className="p-0 space-y-3 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal ({items.length} itens)</span>
                <span>{formatCurrency(totalAmount)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Frete (Entrega Digital)</span>
                <span className="text-green-600 font-medium">Grátis</span>
              </div>
              <div className="border-t pt-3 flex justify-between font-bold text-base">
                <span>Total</span>
                <span className="text-primary">{formatCurrency(totalAmount)}</span>
              </div>
            </CardContent>
            <CardFooter className="p-0 pt-6 flex flex-col space-y-4">
              <Button
                className="w-full gap-2 font-semibold shadow-md"
                size="lg"
                onClick={handleCheckout}
                disabled={checkingOut}
              >
                {checkingOut ? 'Processando Pedido...' : 'Finalizar Compra'}
                <ArrowRight className="h-4 w-4" />
              </Button>

              <div className="space-y-2 text-[11px] text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>Ambiente de pagamento seguro</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Download className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>Liberação automática do download</span>
                </div>
              </div>
            </CardFooter>
          </Card>
        </div>
      )}
    </div>
  );
}
