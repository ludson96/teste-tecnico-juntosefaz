'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShoppingCart,
  User as UserIcon,
  Shield,
  Package,
  LogOut,
  Search,
  Download,
  Menu,
  ChevronDown,
  BookOpen,
  Award,
  Layers,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { useCart } from '@/contexts/cart-context';
import { Button } from './ui/button';
import { apiFetch } from '@/lib/api';

interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export const Navbar: React.FC = () => {
  const { user, logout, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const categoriesRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Carrega categorias da API
  useEffect(() => {
    apiFetch<CategoryItem[]>('/categories')
      .then((data) => setCategories(data))
      .catch(() => {});
  }, []);

  // Fecha o dropdown se clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (categoriesRef.current && !categoriesRef.current.contains(event.target as Node)) {
        setIsCategoriesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/catalog?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      router.push('/catalog');
    }
  };

  const getCategoryIcon = (slug: string) => {
    if (slug.includes('ebook') || slug.includes('book')) {
      return <BookOpen className="h-4 w-4 text-primary" />;
    }
    if (slug.includes('curso')) {
      return <Award className="h-4 w-4 text-emerald-600" />;
    }
    if (slug.includes('template')) {
      return <Layers className="h-4 w-4 text-purple-600" />;
    }
    return <Sparkles className="h-4 w-4 text-amber-600" />;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-primary text-primary-foreground shadow-md">
      <div className="container mx-auto px-4 py-2.5">
        {/* Linha Principal: Logo + Barra de Busca Estilo Mercado Livre + Ações */}
        <div className="flex items-center justify-between gap-4">
          {/* Logo e Nome */}
          <Link
            href="/"
            className="flex items-center gap-2 font-black text-2xl tracking-tight text-white shrink-0 hover:opacity-95 transition-opacity"
          >
            <div className="h-10 w-10 rounded-xl bg-white/15 flex items-center justify-center backdrop-blur-sm border border-white/20 shadow-inner">
              <Package className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-extrabold tracking-tight">DigitalHub</span>
              <span className="text-[10px] font-medium text-white/80 tracking-widest uppercase">Digital Store</span>
            </div>
          </Link>

          {/* Barra de Pesquisa Central Estilo Mercado Livre */}
          <form
            onSubmit={handleSearch}
            className="flex-1 max-w-2xl hidden sm:flex items-center bg-white rounded-md shadow-sm overflow-hidden border border-white/20 focus-within:ring-2 focus-within:ring-white/50"
          >
            <input
              type="text"
              placeholder="Buscar produtos digitais, e-books, cursos, templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none bg-transparent"
            />
            <button
              type="submit"
              className="px-4 py-2.5 text-muted-foreground hover:text-primary transition-colors border-l border-muted flex items-center justify-center bg-muted/20"
              title="Buscar"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          {/* Ações do Usuário & Carrinho */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {user ? (
              <div className="flex items-center gap-1 sm:gap-2">
                <Link href="/orders">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/15 hover:text-white text-xs gap-1.5 font-medium px-2 sm:px-3"
                  >
                    <UserIcon className="h-4 w-4" />
                    <span className="hidden md:inline">
                      Olá, {user.name ? (user.name.includes('@') ? user.name.split('@')[0] : user.name.split(' ')[0]) : 'Cliente'}
                    </span>
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleLogout}
                  title="Sair"
                  className="text-white hover:bg-white/15 hover:text-white h-8 w-8"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-1 sm:gap-2 text-xs">
                <Link href="/register">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/15 hover:text-white text-xs font-semibold px-2 sm:px-3"
                  >
                    Crie a sua conta
                  </Button>
                </Link>
                <Link href="/login">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/15 hover:text-white text-xs font-semibold px-2 sm:px-3"
                  >
                    Entre
                  </Button>
                </Link>
              </div>
            )}

            {/* Carrinho */}
            <Link href="/cart">
              <Button
                variant="ghost"
                size="sm"
                className="relative text-white hover:bg-white/15 hover:text-white p-2 h-9 w-9 sm:w-auto sm:px-3 gap-2"
                title="Meu Carrinho"
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="hidden lg:inline text-xs font-semibold">Carrinho</span>
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 sm:top-1 sm:right-1 bg-amber-400 text-slate-900 font-extrabold text-[11px] h-5 min-w-[20px] px-1 rounded-full flex items-center justify-center shadow-md">
                    {itemCount}
                  </span>
                )}
              </Button>
            </Link>
          </div>
        </div>

        {/* Barra de Pesquisa Mobile */}
        <form
          onSubmit={handleSearch}
          className="flex sm:hidden mt-2.5 items-center bg-white rounded-md shadow-sm overflow-hidden"
        >
          <input
            type="text"
            placeholder="Buscar no DigitalHub..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground outline-none"
          />
          <button type="submit" className="px-3 py-2 text-muted-foreground">
            <Search className="h-4 w-4" />
          </button>
        </form>

        {/* Linha Secundária de Navegação com Dropdown Animado de Categorias */}
        <div className="flex items-center justify-between text-xs text-white/90 pt-2.5 mt-2 border-t border-white/15">
          <nav className="flex items-center gap-5 overflow-visible py-1">
            {/* Botão de Categorias com Seta e Dropdown Animado estilo Mercado Livre */}
            <div
              ref={categoriesRef}
              className="relative"
              onMouseEnter={() => setIsCategoriesOpen(true)}
              onMouseLeave={() => setIsCategoriesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsCategoriesOpen((prev) => !prev)}
                className="flex items-center gap-1 font-semibold hover:text-white transition-colors cursor-pointer py-1 px-1.5 rounded hover:bg-white/10"
                aria-expanded={isCategoriesOpen}
              >
                <Menu className="h-3.5 w-3.5" />
                <span>Categorias</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    isCategoriesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Menu Suspenso Animado */}
              <div
                className={`absolute left-0 top-full pt-1.5 z-50 w-72 transition-all duration-200 origin-top-left ${
                  isCategoriesOpen
                    ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 scale-95 -translate-y-1 pointer-events-none'
                }`}
              >
                <div className="bg-card text-foreground rounded-lg shadow-xl border border-border p-2 space-y-1">
                  <div className="px-3 py-1.5 text-[11px] font-bold text-muted-foreground uppercase tracking-wider border-b border-border mb-1">
                    Departamentos Digitais
                  </div>

                  {categories.length > 0 ? (
                    categories.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/catalog?categorySlug=${cat.slug}`}
                        onClick={() => setIsCategoriesOpen(false)}
                        className="flex items-center justify-between p-2 rounded-md hover:bg-primary/10 hover:text-primary transition-colors text-xs group"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="p-1.5 rounded-md bg-muted/60 group-hover:bg-primary/20 transition-colors">
                            {getCategoryIcon(cat.slug)}
                          </div>
                          <div>
                            <p className="font-semibold">{cat.name}</p>
                            {cat.description && (
                              <p className="text-[10px] text-muted-foreground line-clamp-1">
                                {cat.description}
                              </p>
                            )}
                          </div>
                        </div>
                        <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                      </Link>
                    ))
                  ) : (
                    <div className="p-3 text-center text-xs text-muted-foreground">
                      Carregando categorias...
                    </div>
                  )}

                  <div className="pt-1 mt-1 border-t border-border">
                    <Link
                      href="/catalog"
                      onClick={() => setIsCategoriesOpen(false)}
                      className="flex items-center justify-center gap-1.5 p-2 rounded-md bg-muted/40 hover:bg-muted text-xs font-bold text-primary transition-colors"
                    >
                      <span>Ver Todo o Catálogo</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {user && (
              <Link
                href="/my-downloads"
                className="flex items-center gap-1 hover:text-white font-medium transition-colors whitespace-nowrap text-amber-300"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Meus Downloads</span>
              </Link>
            )}
            {user && (
              <Link
                href="/orders"
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                Minhas Compras
              </Link>
            )}
          </nav>

          {isAdmin && (
            <Link
              href="/admin"
              className="hidden sm:flex items-center gap-1 bg-white/20 hover:bg-white/30 text-white font-bold px-2.5 py-1 rounded-md text-[11px] transition-colors"
            >
              <Shield className="h-3.5 w-3.5" />
              <span>Admin</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
