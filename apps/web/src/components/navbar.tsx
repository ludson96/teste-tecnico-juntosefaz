'use client';

import React, { useState } from 'react';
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
} from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { useCart } from '@/contexts/cart-context';
import { Button } from './ui/button';

export const Navbar: React.FC = () => {
  const { user, logout, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/catalog?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      router.push('/catalog');
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-primary text-primary-foreground shadow-md">
      {/* Top Banner Mercado Livre Style */}
      <div className="bg-primary/95 text-[11px] text-primary-foreground/90 border-b border-white/10 py-1 px-4 text-center">
        ⚡ <strong>Entrega Digital Imediata:</strong> receba seus e-books, cursos e templates na hora via PIX ou Cartão!
      </div>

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
                    <span className="hidden md:inline">Olá, {user.name.split(' ')[0]}</span>
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={logout}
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

        {/* Linha Secundária de Navegação Estilo Mercado Livre */}
        <div className="flex items-center justify-between text-xs text-white/90 pt-2.5 mt-2 border-t border-white/15">
          <nav className="flex items-center gap-5 overflow-x-auto py-1 scrollbar-none">
            <Link
              href="/catalog"
              className="flex items-center gap-1 font-semibold hover:text-white transition-colors whitespace-nowrap"
            >
              <Menu className="h-3.5 w-3.5" />
              <span>Categorias</span>
            </Link>
            <Link
              href="/catalog"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Ofertas do Dia
            </Link>
            <Link
              href="/catalog?categorySlug=cursos"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Cursos
            </Link>
            <Link
              href="/catalog?categorySlug=e-books"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              E-books
            </Link>
            <Link
              href="/catalog?categorySlug=templates"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Templates
            </Link>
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
