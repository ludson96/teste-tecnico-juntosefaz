'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiFetch } from '@/lib/api';
import { useAuth } from './auth-context';

export interface CartItem {
  productId: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  imageUrl?: string;
  subtotal: number;
}

export interface CartData {
  id: string;
  items: CartItem[];
  totalAmount: number;
}

interface CartContextType {
  cart: CartData | null;
  loading: boolean;
  refreshCart: () => Promise<void>;
  addItem: (productId: string) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  itemCount: number;
}

const CartContext = createContext<CartContextType>({} as CartContextType);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState<CartData | null>(null);
  const [loading, setLoading] = useState(false);

  const refreshCart = async () => {
    if (!user) {
      setCart(null);
      return;
    }
    try {
      setLoading(true);
      const data = await apiFetch<CartData>('/cart');
      setCart(data);
    } catch {
      // Ignora erro se carrinho ainda não existir
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      refreshCart();
    } else {
      setCart(null);
    }
  }, [user]);

  const addItem = async (productId: string) => {
    await apiFetch('/cart/items', {
      method: 'POST',
      body: JSON.stringify({ productId }),
    });
    await refreshCart();
  };

  const removeItem = async (productId: string) => {
    await apiFetch(`/cart/items/${productId}`, {
      method: 'DELETE',
    });
    await refreshCart();
  };

  const clearCart = async () => {
    await apiFetch('/cart', {
      method: 'DELETE',
    });
    await refreshCart();
  };

  const itemCount = cart?.items?.length || 0;

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        refreshCart,
        addItem,
        removeItem,
        clearCart,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
