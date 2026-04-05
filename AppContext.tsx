import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  tags: string[];
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  orders: Order[];
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'En cours' | 'Expédiée' | 'Livrée' | 'Annulée';
}

interface AppContextType {
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;

  // Auth
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (firstName: string, lastName: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;

  // Search
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('koundi_cart');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('koundi_user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('koundi_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (user) localStorage.setItem('koundi_user', JSON.stringify(user));
    else localStorage.removeItem('koundi_user');
  }, [user]);

  const addToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) {
        return prev.map(i =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(i => i.product.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) { removeFromCart(productId); return; }
    setCart(prev =>
      prev.map(i => i.product.id === productId ? { ...i, quantity } : i)
    );
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  const login = async (email: string, _password: string): Promise<boolean> => {
    // Simulate authentication (mock)
    const mockUsers = JSON.parse(localStorage.getItem('koundi_registered_users') || '[]');
    const found = mockUsers.find((u: any) => u.email === email);
    if (found) {
      setUser(found);
      return true;
    }
    return false;
  };

  const register = async (firstName: string, lastName: string, email: string, _password: string): Promise<boolean> => {
    const mockUsers = JSON.parse(localStorage.getItem('koundi_registered_users') || '[]');
    if (mockUsers.find((u: any) => u.email === email)) return false;
    const newUser: User = {
      id: Date.now().toString(),
      firstName,
      lastName,
      email,
      orders: [
        {
          id: 'CMD-001',
          date: '2026-03-15',
          items: [],
          total: 28500,
          status: 'Livrée',
        },
      ],
    };
    mockUsers.push(newUser);
    localStorage.setItem('koundi_registered_users', JSON.stringify(mockUsers));
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('koundi_user');
  };

  const updateProfile = (data: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    const mockUsers = JSON.parse(localStorage.getItem('koundi_registered_users') || '[]');
    const idx = mockUsers.findIndex((u: any) => u.id === user.id);
    if (idx >= 0) { mockUsers[idx] = updated; localStorage.setItem('koundi_registered_users', JSON.stringify(mockUsers)); }
  };

  return (
    <AppContext.Provider value={{
      cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount,
      user, isLoggedIn: !!user, login, register, logout, updateProfile,
      searchQuery, setSearchQuery,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
