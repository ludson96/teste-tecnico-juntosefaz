'use client';

import React, { Suspense, useEffect, useState, useTransition } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, PackageOpen } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ProductCard, ProductItem } from '@/components/product-card';
import { CategoryFilter, Category } from '@/components/category-filter';
import { apiFetch } from '@/lib/api';

function CatalogContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams?.get('search') || '';
  const initialCategory = searchParams?.get('categorySlug') || '';

  const [products, setProducts] = useState<ProductItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [loading, setLoading] = useState(true);
  const [, startTransition] = useTransition();

  useEffect(() => {
    if (initialSearch) setSearch(initialSearch);
    if (initialCategory) setSelectedCategory(initialCategory);
  }, [initialSearch, initialCategory]);

  useEffect(() => {
    // Busca inicial de categorias
    apiFetch<Category[]>('/categories')
      .then((data) => setCategories(data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (selectedCategory) params.append('categorySlug', selectedCategory);

    const query = params.toString() ? `?${params.toString()}` : '';

    const timeout = setTimeout(() => {
      startTransition(() => {
        apiFetch<{ items: ProductItem[] }>(`/products${query}`)
          .then((res) => setProducts(res.items || []))
          .catch(() => setProducts([]))
          .finally(() => setLoading(false));
      });
    }, 250);

    return () => clearTimeout(timeout);
  }, [search, selectedCategory]);

  return (
    <div className="bg-[#f5f5f5] dark:bg-background min-h-screen py-6">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Barra Superior de Resultados e Filtros */}
        <div className="bg-card rounded-lg border border-border p-4 shadow-2xs mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            <div>
              <h1 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <span>Catálogo de Produtos Digitais</span>
                <span className="text-xs font-normal text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                  {products.length} resultados
                </span>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                {selectedCategory
                  ? `Filtrado por: ${categories.find((c) => c.slug === selectedCategory)?.name || selectedCategory}`
                  : 'Exibindo todos os materiais com entrega imediata'}
              </p>
            </div>

            {/* Input de Busca In-page */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Filtrar por título..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 text-xs h-9 bg-background"
              />
            </div>
          </div>

          {/* Filtro de Categorias */}
          <div className="mt-4 pt-3 border-t border-border flex items-center gap-2 overflow-x-auto">
            <span className="text-xs font-semibold text-muted-foreground shrink-0 hidden sm:inline">
              Categorias:
            </span>
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
          </div>
        </div>

        {/* Grid de Produtos / Estados de Loading e Vazio */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-lg border bg-card p-4 space-y-3 animate-pulse">
                <div className="aspect-[4/3] bg-muted rounded-md" />
                <div className="h-4 bg-muted rounded w-3/4" />
                <div className="h-6 bg-muted rounded w-1/3" />
                <div className="h-8 bg-muted rounded mt-2" />
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border rounded-lg bg-card shadow-2xs">
            <PackageOpen className="mx-auto h-12 w-12 text-muted-foreground/50 mb-3" />
            <h3 className="text-base font-semibold">Nenhum produto encontrado</h3>
            <p className="text-xs text-muted-foreground mt-1 max-w-sm mx-auto">
              Não encontramos nenhum produto para os termos informados. Tente buscar por outros termos ou limpe os filtros.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-[#f5f5f5] dark:bg-background min-h-screen py-6">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="rounded-lg border bg-card p-4 space-y-3 animate-pulse">
                  <div className="aspect-[4/3] bg-muted rounded-md" />
                  <div className="h-4 bg-muted rounded w-3/4" />
                  <div className="h-6 bg-muted rounded w-1/3" />
                  <div className="h-8 bg-muted rounded mt-2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}
