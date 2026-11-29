'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, ArrowRight, Clock, CheckCircle2, XCircle, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';
import { useAuth } from '@/contexts/auth-context';
import { apiFetch } from '@/lib/api';

interface OrderSummary {
  id: string;
  totalAmount: number;
  status: string;
  itemsCount: number;
  createdAt: string;
}

export default function OrdersHistoryPage() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    apiFetch<OrderSummary[]>('/orders')
      .then((data) => setOrders(data))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, [user]);

  if (authLoading || (loading && user)) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-4xl animate-pulse space-y-4">
        <div className="h-8 bg-muted rounded w-48 mb-6" />
        <div className="h-20 bg-muted rounded-xl" />
        <div className="h-20 bg-muted rounded-xl" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-16 text-center max-w-md">
        <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground mb-3" />
        <h2 className="text-xl font-bold">Faça login para ver seu histórico</h2>
        <Link href="/login?redirect=/orders" className="inline-block mt-4">
          <Button>Entrar na Conta</Button>
        </Link>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PAID':
      case 'APPROVED':
        return (
          <Badge className="bg-green-600 hover:bg-green-700 gap-1">
            <CheckCircle2 className="h-3 w-3" /> Pago
          </Badge>
        );
      case 'PENDING':
        return (
          <Badge variant="outline" className="text-amber-600 border-amber-300 bg-amber-50 gap-1">
            <Clock className="h-3 w-3 animate-spin" /> Pagamento Pendente
          </Badge>
        );
      case 'CANCELLED':
      case 'FAILED':
        return (
          <Badge variant="destructive" className="gap-1">
            <XCircle className="h-3 w-3" /> Cancelado
          </Badge>
        );
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Histórico de Compras</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Acompanhe todos os seus pedidos realizados, valores e status de pagamento.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-16 border rounded-xl bg-card">
          <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground/40 mb-3" />
          <h3 className="text-lg font-semibold">Nenhum pedido realizado ainda</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-sm mx-auto">
            Quando você concluir um pedido pelo catálogo, ele ficará registrado aqui.
          </p>
          <Link href="/catalog" className="inline-block mt-6">
            <Button className="gap-2">
              Explorar Catálogo <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id} className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm hover:border-primary/40 transition-colors">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-foreground">
                    #{order.id.substring(0, 8)}
                  </span>
                  {getStatusBadge(order.status)}
                </div>
                <p className="text-xs text-muted-foreground">
                  Realizado em {new Date(order.createdAt).toLocaleDateString('pt-BR')} às{' '}
                  {new Date(order.createdAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} ·{' '}
                  {order.itemsCount} {order.itemsCount === 1 ? 'item' : 'itens'}
                </p>
              </div>

              <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-3 sm:pt-0">
                <div className="text-right">
                  <span className="text-xs text-muted-foreground block">Valor Total</span>
                  <span className="text-base font-bold text-foreground">
                    {formatCurrency(order.totalAmount)}
                  </span>
                </div>

                {order.status === 'PENDING' ? (
                  <Link href={`/checkout/${order.id}`}>
                    <Button size="sm" className="gap-1.5 font-semibold">
                      Pagar Agora <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                ) : (
                  <Link href={`/checkout/${order.id}`}>
                    <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                      Ver Detalhes <ArrowUpRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
