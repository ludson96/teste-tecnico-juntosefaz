'use client';

import React, { useEffect, useState, useTransition } from 'react';
import { Search, PackageOpen } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ProductCard, ProductItem } from '@/components/product-card';
import { CategoryFilter, Category } from '@/components/category-filter';
import { apiFetch } from '@/lib/api';

export default function CatalogPage() {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [, startTransition] = useTransition();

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
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header da Página */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Catálogo de Produtos Digitais</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Explore nossa biblioteca selecionada de materiais educacionais, templates e ferramentas.
        </p>
      </div>

      {/* Controles de Busca e Filtro */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between mb-8">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por nome ou descrição..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </div>

      {/* Grid de Produtos / Estados de Loading e Vazio */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="rounded-xl border bg-card p-4 space-y-3 animate-pulse">
              <div className="aspect-video bg-muted rounded-lg" />
              <div className="h-4 bg-muted rounded w-3/4" />
              <div className="h-3 bg-muted rounded w-1/2" />
              <div className="h-8 bg-muted rounded mt-4" />
            </div>
          ))}
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border rounded-xl bg-card">
          <PackageOpen className="mx-auto h-12 w-12 text-muted-foreground/50 mb-3" />
          <h3 className="text-lg font-semibold">Nenhum produto encontrado</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-sm mx-auto">
            Não encontramos nenhum produto para os filtros selecionados. Tente buscar por outros termos.
          </p>
        </div>
      )}
    </div>
  );
}
