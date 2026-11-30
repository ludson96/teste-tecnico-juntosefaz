'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  Download,
  ShieldCheck,
  Zap,
  CreditCard,
  QrCode,
  Sparkles,
  BookOpen,
  Code,
  Layers,
  Award,
} from 'lucide-react';
import { ProductCard, ProductItem } from '@/components/product-card';
import { apiFetch } from '@/lib/api';

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ items: ProductItem[] }>('/products?limit=8')
      .then((res) => setFeaturedProducts(res.items || []))
      .catch(() => setFeaturedProducts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex flex-col gap-6 pb-16 bg-[#f5f5f5] dark:bg-background min-h-screen">
      {/* Banner Principal Estilo Mercado Livre (Azul da marca) */}
      <section className="relative bg-gradient-to-r from-primary via-blue-600 to-indigo-700 text-white overflow-hidden shadow-sm">
        <div className="container mx-auto px-4 py-10 md:py-16">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-bold uppercase tracking-wider text-white border border-white/25">
              <Sparkles className="h-3.5 w-3.5" />
              <span>O Maior Marketplace de Produtos Digitais</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Acelere sua carreira com recursos digitais de ponta
            </h1>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed font-normal">
              E-books de arquitetura de software, templates prontos para produção e cursos completos. Compre e baixe imediatamente sem complicação.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link href="/catalog">
                <Button size="lg" className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold shadow-md gap-2 border-0">
                  Ver Ofertas do Dia <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/catalog?categorySlug=cursos">
                <Button size="lg" variant="outline" className="text-white border-white/40 hover:bg-white/10 hover:text-white font-semibold">
                  Explorar Cursos
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Efeito decorativo de fundo */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 pointer-events-none hidden md:flex items-center justify-center">
          <Code className="w-96 h-96 text-white" />
        </div>
      </section>

      {/* Faixa de Vantagens / Meios de Pagamento Estilo Mercado Livre */}
      <section className="container mx-auto px-4 -mt-4">
        <div className="bg-card rounded-lg shadow-sm border border-border p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
          <div className="flex items-center gap-3 pt-2 sm:pt-0 sm:px-3">
            <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <CreditCard className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">Pague com Cartão</p>
              <p className="text-[11px] text-muted-foreground">Em até 6x sem juros</p>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2 sm:pt-0 sm:px-3">
            <div className="h-10 w-10 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
              <QrCode className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">PIX Imediato</p>
              <p className="text-[11px] text-muted-foreground">Aprovação e liberação na hora</p>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2 sm:pt-0 sm:px-3">
            <div className="h-10 w-10 rounded-full bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">Download Instantâneo</p>
              <p className="text-[11px] text-muted-foreground">Arquivos seguros em nuvem</p>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2 sm:pt-0 sm:px-3">
            <div className="h-10 w-10 rounded-full bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">Acesso Vitalício</p>
              <p className="text-[11px] text-muted-foreground">Garantia total de posse</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categorias em Círculos Estilo Mercado Livre */}
      <section className="container mx-auto px-4 mt-2">
        <h2 className="text-base font-bold text-foreground mb-3 flex items-center gap-2">
          <span>Categorias em Destaque</span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Link
            href="/catalog?categorySlug=e-books"
            className="flex items-center gap-3 p-3.5 bg-card rounded-lg border border-border shadow-2xs hover:shadow-md hover:border-primary/50 transition-all group"
          >
            <div className="h-11 w-11 rounded-full bg-blue-50 dark:bg-blue-950/40 text-primary flex items-center justify-center group-hover:scale-105 transition-transform">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">E-books Técnicos</p>
              <p className="text-[11px] text-muted-foreground">Arquitetura & DDD</p>
            </div>
          </Link>

          <Link
            href="/catalog?categorySlug=cursos"
            className="flex items-center gap-3 p-3.5 bg-card rounded-lg border border-border shadow-2xs hover:shadow-md hover:border-primary/50 transition-all group"
          >
            <div className="h-11 w-11 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">Cursos Práticos</p>
              <p className="text-[11px] text-muted-foreground">Do Zero ao Avançado</p>
            </div>
          </Link>

          <Link
            href="/catalog?categorySlug=templates"
            className="flex items-center gap-3 p-3.5 bg-card rounded-lg border border-border shadow-2xs hover:shadow-md hover:border-primary/50 transition-all group"
          >
            <div className="h-11 w-11 rounded-full bg-purple-50 dark:bg-purple-950/40 text-purple-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">Templates & Kits</p>
              <p className="text-[11px] text-muted-foreground">Clean Arch & Boilerplates</p>
            </div>
          </Link>

          <Link
            href="/catalog"
            className="flex items-center gap-3 p-3.5 bg-card rounded-lg border border-border shadow-2xs hover:shadow-md hover:border-primary/50 transition-all group"
          >
            <div className="h-11 w-11 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">Ver Todo o Catálogo</p>
              <p className="text-[11px] text-muted-foreground">Todos os lançamentos</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Grid de Ofertas e Produtos em Destaque */}
      <section className="container mx-auto px-4 mt-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-baseline gap-2">
            <h2 className="text-xl font-bold text-foreground">Ofertas do Dia</h2>
            <span className="text-xs text-muted-foreground font-medium hidden sm:inline">Os produtos digitais mais procurados</span>
          </div>
          <Link
            href="/catalog"
            className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
          >
            Ver mais produtos <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-lg border bg-card p-4 space-y-3 animate-pulse">
                <div className="aspect-[4/3] bg-muted rounded-md" />
                <div className="h-4 bg-muted rounded w-3/4" />
                <div className="h-6 bg-muted rounded w-1/3" />
                <div className="h-8 bg-muted rounded mt-2" />
              </div>
            ))}
          </div>
        ) : featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="p-8 text-center bg-card rounded-lg border">
            <p className="text-sm text-muted-foreground">Nenhum produto em destaque no momento.</p>
          </div>
        )}
      </section>
    </div>
  );
}
