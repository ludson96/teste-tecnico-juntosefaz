'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  QrCode,
  CreditCard,
  Barcode,
  CheckCircle2,
  Clock,
  Download,
  Copy,
  Check,
  ArrowRight,
  ShieldAlert,
  Smartphone,
  FileText,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';
import { apiFetch } from '@/lib/api';
import { useCart } from '@/contexts/cart-context';

interface OrderDetails {
  id: string;
  totalAmount: number;
  status: string;
  items: Array<{
    id: string;
    productName: string;
    unitPrice: number;
    quantity: number;
    subtotal: number;
  }>;
}

interface PaymentInstruction {
  paymentId: string;
  externalId: string;
  status: string;
  amount: number;
  paymentMethod: string;
  qrCodePix?: string;
  barcodeBoleto?: string;
}

export default function CheckoutPage() {
  const params = useParams();
  const orderId = params?.orderId as string;
  const router = useRouter();
  const { refreshCart, refreshPurchasedProducts } = useCart();

  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [selectedMethod, setSelectedMethod] = useState<'PIX' | 'CREDIT_CARD' | 'BOLETO'>('PIX');
  const [instruction, setInstruction] = useState<PaymentInstruction | null>(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [copied, setCopied] = useState(false);
  const [currentStatus, setCurrentStatus] = useState<string>('PENDING');

  // Estados para simulação de pagamento
  const [simulating, setSimulating] = useState(false);
  const [cardData, setCardData] = useState({
    number: '4532 •••• •••• 8821',
    holder: 'CLIENTE TESTE',
    expiry: '12/28',
    cvv: '888',
  });

  // 1. Carrega dados do pedido
  useEffect(() => {
    if (!orderId) return;
    apiFetch<OrderDetails>(`/orders/${orderId}`)
      .then((data) => {
        setOrder(data);
        setCurrentStatus(data.status);
      })
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [orderId]);

  // 2. Pooling de consulta de status quando o pagamento for iniciado
  useEffect(() => {
    if (!orderId || currentStatus === 'PAID') return;

    const interval = setInterval(() => {
      apiFetch<{ status: string }>(`/payments/order/${orderId}/status`)
        .then((res) => {
          if (res.status === 'APPROVED' || res.status === 'PAID') {
            setCurrentStatus('PAID');
            refreshCart();
            refreshPurchasedProducts();
          }
        })
        .catch(() => {});
    }, 3000);

    return () => clearInterval(interval);
  }, [orderId, currentStatus]);

  // 3. Inicia pagamento no gateway
  const handleInitiatePayment = async () => {
    try {
      setPaying(true);
      const res = await apiFetch<PaymentInstruction>('/payments', {
        method: 'POST',
        body: JSON.stringify({
          orderId,
          paymentMethod: selectedMethod,
        }),
      });
      setInstruction(res);
      setCurrentStatus(res.status);
      // Atualiza o carrinho agora que o método de pagamento foi escolhido e iniciado
      await refreshCart();
    } catch (err: any) {
      alert(err.message || 'Falha ao gerar instruções de pagamento');
    } finally {
      setPaying(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // 4. Simulação de pagamento pelo usuário (com delay realista e chamada ao webhook)
  const handleConfirmSimulatedPayment = async () => {
    if (!instruction?.externalId) return;
    try {
      setSimulating(true);
      // Simula o tempo de processamento bancário (1.5 segundos)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      await apiFetch('/payments/webhook', {
        method: 'POST',
        body: JSON.stringify({
          externalId: instruction.externalId,
          status: 'APPROVED',
        }),
      });
      setCurrentStatus('PAID');
      await refreshCart();
      await refreshPurchasedProducts();
    } catch (err: any) {
      alert('Erro ao confirmar pagamento simulado: ' + err.message);
    } finally {
      setSimulating(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center animate-pulse">
        <div className="h-8 bg-muted rounded w-48 mx-auto mb-4" />
        <div className="h-4 bg-muted rounded w-64 mx-auto" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-16 text-center max-w-md">
        <ShieldAlert className="mx-auto h-12 w-12 text-destructive mb-3" />
        <h2 className="text-xl font-bold">Pedido não localizado</h2>
        <Link href="/catalog" className="inline-block mt-4">
          <Button variant="outline">Voltar ao Catálogo</Button>
        </Link>
      </div>
    );
  }

  // TELA DE SUCESSO / APROVADO
  if (currentStatus === 'PAID' || currentStatus === 'APPROVED') {
    return (
      <div className="container mx-auto px-4 py-16 max-w-xl text-center">
        <Card className="p-8 shadow-xl border-green-500/30 bg-gradient-to-b from-green-500/5 to-background">
          <div className="h-16 w-16 bg-green-500/10 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <CardTitle className="text-2xl font-extrabold text-foreground">
            Pagamento Confirmado com Sucesso!
          </CardTitle>
          <CardDescription className="text-sm mt-2">
            Seu pedido #{order.id.substring(0, 8)} foi aprovado e seus produtos digitais já estão disponíveis para download.
          </CardDescription>

          <div className="my-6 border rounded-xl p-4 bg-card text-left space-y-2">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Itens Liberados:
            </span>
            {order.items.map((i) => (
              <div key={i.id} className="flex justify-between text-sm py-1 border-b last:border-b-0">
                <span className="font-medium text-foreground">{i.productName}</span>
                <span className="text-muted-foreground">{formatCurrency(i.subtotal)}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/my-downloads">
              <Button size="lg" className="w-full sm:w-auto gap-2 bg-green-600 hover:bg-green-700">
                <Download className="h-4 w-4" /> Acessar Meus Downloads
              </Button>
            </Link>
            <Link href="/catalog">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Continuar Comprando
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-extrabold tracking-tight mb-2">Checkout & Pagamento</h1>
      <p className="text-sm text-muted-foreground mb-8">
        Pedido #{order.id.substring(0, 8)} · Total a pagar: <strong className="text-foreground">{formatCurrency(order.totalAmount)}</strong>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* Escolha do Método */}
        <div className="md:col-span-2 space-y-6">
          <Card className="p-6">
            <CardTitle className="text-lg mb-4">1. Selecione a Forma de Pagamento</CardTitle>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedMethod('PIX');
                  setInstruction(null);
                }}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                  selectedMethod === 'PIX'
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-border hover:border-muted-foreground/30'
                }`}
              >
                <QrCode className="h-6 w-6 mb-2" />
                <span className="text-xs font-bold">PIX</span>
                <span className="text-[10px] text-muted-foreground mt-0.5">Imediato</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedMethod('CREDIT_CARD');
                  setInstruction(null);
                }}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                  selectedMethod === 'CREDIT_CARD'
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-border hover:border-muted-foreground/30'
                }`}
              >
                <CreditCard className="h-6 w-6 mb-2" />
                <span className="text-xs font-bold">Cartão</span>
                <span className="text-[10px] text-muted-foreground mt-0.5">Até 12x</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedMethod('BOLETO');
                  setInstruction(null);
                }}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                  selectedMethod === 'BOLETO'
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-border hover:border-muted-foreground/30'
                }`}
              >
                <Barcode className="h-6 w-6 mb-2" />
                <span className="text-xs font-bold">Boleto</span>
                <span className="text-[10px] text-muted-foreground mt-0.5">Bancário</span>
              </button>
            </div>
          </Card>

          {/* Área de Ação / Instrução Gerada */}
          {!instruction ? (
            <Card className="p-6 text-center">
              <h3 className="text-base font-semibold mb-2">2. Iniciar Simulação de Compra</h3>
              <p className="text-sm text-muted-foreground mb-5">
                Clique abaixo para gerar as instruções de pagamento via <strong>{selectedMethod}</strong> no gateway.
              </p>
              <Button size="lg" onClick={handleInitiatePayment} disabled={paying} className="gap-2">
                {paying ? 'Iniciando Simulação...' : `Iniciar Simulação com ${selectedMethod}`}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Card>
          ) : (
            <Card className="p-6 border-primary/40 space-y-5">
              <div className="flex items-center justify-between border-b pb-3">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-amber-500 animate-spin" />
                  <span className="text-sm font-semibold">Aguardando Pagamento do Cliente</span>
                </div>
                <Badge variant="outline">{instruction.paymentMethod}</Badge>
              </div>

              {/* Detalhes específicos de cada método */}
              {selectedMethod === 'PIX' && instruction.qrCodePix && (
                <div className="space-y-4 text-center">
                  <div className="p-4 bg-white rounded-xl inline-block border mx-auto shadow-sm">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
                        instruction.qrCodePix,
                      )}`}
                      alt="QR Code PIX"
                      className="w-44 h-44 mx-auto"
                    />
                  </div>
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-semibold text-muted-foreground">Código PIX Copia e Cola:</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        readOnly
                        value={instruction.qrCodePix}
                        className="text-xs p-2.5 rounded-lg border bg-muted flex-1 font-mono truncate"
                      />
                      <Button size="sm" onClick={() => handleCopy(instruction.qrCodePix!)} className="gap-1.5 shrink-0">
                        {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                        {copied ? 'Copiado' : 'Copiar'}
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {selectedMethod === 'BOLETO' && instruction.barcodeBoleto && (
                <div className="space-y-4">
                  <div className="p-4 bg-muted/30 rounded-xl border space-y-2">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <FileText className="h-4 w-4 text-primary" />
                      <span>Boleto Bancário Digital</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Vencimento: em 3 dias úteis · Valor: {formatCurrency(order.totalAmount)}
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground">Linha Digitável do Boleto:</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        readOnly
                        value={instruction.barcodeBoleto}
                        className="text-xs p-2.5 rounded-lg border bg-muted flex-1 font-mono"
                      />
                      <Button size="sm" onClick={() => handleCopy(instruction.barcodeBoleto!)} className="gap-1.5 shrink-0">
                        {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                        {copied ? 'Copiado' : 'Copiar'}
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {selectedMethod === 'CREDIT_CARD' && (
                <div className="space-y-3">
                  <div className="p-4 bg-muted/40 rounded-xl border space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-muted-foreground">Cartão de Crédito Simulado</span>
                      <CreditCard className="h-5 w-5 text-primary" />
                    </div>
                    <div className="space-y-2 text-xs">
                      <div>
                        <span className="text-muted-foreground">Número: </span>
                        <span className="font-mono font-semibold">{cardData.number}</span>
                      </div>
                      <div className="flex justify-between">
                        <div>
                          <span className="text-muted-foreground">Titular: </span>
                          <span className="font-semibold">{cardData.holder}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Validade: </span>
                          <span className="font-semibold">{cardData.expiry}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Botão de Simulação de Pagamento Interativo */}
              <div className="pt-4 border-t space-y-3">
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 flex items-start gap-2.5 text-xs text-amber-700 dark:text-amber-400">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>
                    <strong>Ambiente de Simulação:</strong> Para simular a experiência de compra real como cliente, clique no botão abaixo para processar o pagamento do pedido.
                  </span>
                </div>

                <Button
                  size="lg"
                  onClick={handleConfirmSimulatedPayment}
                  disabled={simulating}
                  className="w-full gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-6 shadow-md transition-all"
                >
                  {simulating ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Processando Pagamento no Gateway...</span>
                    </>
                  ) : selectedMethod === 'PIX' ? (
                    <>
                      <Smartphone className="h-5 w-5" />
                      <span>Simular Pagamento no App do Banco (PIX)</span>
                    </>
                  ) : selectedMethod === 'CREDIT_CARD' ? (
                    <>
                      <CreditCard className="h-5 w-5" />
                      <span>Pagar Agora {formatCurrency(order.totalAmount)} (Simulação Cartão)</span>
                    </>
                  ) : (
                    <>
                      <Barcode className="h-5 w-5" />
                      <span>Simular Pagamento do Boleto Bancário</span>
                    </>
                  )}
                </Button>
                <p className="text-center text-[11px] text-muted-foreground">
                  Ao clicar, o gateway processa a transação e libera o acesso aos arquivos instantaneamente.
                </p>
              </div>
            </Card>
          )}
        </div>

        {/* Resumo Lateral */}
        <Card className="p-6">
          <CardTitle className="text-base mb-4">Resumo da Compra</CardTitle>
          <div className="space-y-3 text-sm">
            {order.items.map((i) => (
              <div key={i.id} className="flex justify-between py-1 border-b text-xs">
                <span className="text-foreground font-medium line-clamp-1 flex-1 pr-2">
                  {i.productName}
                </span>
                <span className="text-muted-foreground shrink-0">{formatCurrency(i.subtotal)}</span>
              </div>
            ))}
            <div className="flex justify-between font-bold text-sm pt-2">
              <span>Total</span>
              <span className="text-primary">{formatCurrency(order.totalAmount)}</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
