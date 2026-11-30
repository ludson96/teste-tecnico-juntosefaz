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

interface DownloadableProduct {
  productId: string;
  productName: string;
  fileKey: string;
  grantedAt: string;
}

interface CartContextType {
  cart: CartData | null;
  loading: boolean;
  purchasedProductIds: string[];
  refreshCart: () => Promise<void>;
  refreshPurchasedProducts: () => Promise<void>;
  isProductPurchased: (productId: string) => boolean;
  isInCart: (productId: string) => boolean;
  addItem: (productId: string) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  itemCount: number;
}

const CartContext = createContext<CartContextType>({} as CartContextType);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState<CartData | null>(null);
  const [purchasedProductIds, setPurchasedProductIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const refreshPurchasedProducts = async () => {
    if (!user) {
      setPurchasedProductIds([]);
      return;
    }
    try {
      const data = await apiFetch<DownloadableProduct[]>('/downloads/my-products');
      if (Array.isArray(data)) {
        setPurchasedProductIds(data.map((item) => item.productId));
      }
    } catch {
      // Ignora erro se não autenticado ou falhar consulta
    }
  };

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
      refreshPurchasedProducts();
    } else {
      setCart(null);
      setPurchasedProductIds([]);
    }
  }, [user]);

  const isProductPurchased = (productId: string) => {
    return purchasedProductIds.includes(productId);
  };

  const isInCart = (productId: string) => {
    return !!cart?.items?.some((item) => item.productId === productId);
  };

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
        purchasedProductIds,
        refreshCart,
        refreshPurchasedProducts,
        isProductPurchased,
        isInCart,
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
