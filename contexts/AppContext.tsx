
import React, { createContext, useState, useContext, ReactNode, useMemo } from 'react';
import { User, CartItem, Product, Coupon } from '../types';
import { validateCoupon } from '../services/mockApi';

interface AppContextType {
  user: User | null;
  isAdmin: boolean;
  login: (email: string, isAdmin?: boolean) => void;
  logout: () => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, size: string, color: string) => void;
  removeFromCart: (productId: number) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number; // Represents the subtotal before discount
  discount: number;
  finalTotal: number; // Represents the total after discount
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => Promise<{ success: boolean; message: string }>;
  removeCoupon: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  const isAdmin = user?.isAdmin || false;

  const login = (email: string, isAdmin = false) => {
    setUser({ id: 'user-123', email, isAdmin });
  };

  const logout = () => {
    setUser(null);
  };

  const addToCart = (product: Product, quantity: number, selectedSize: string, selectedColor: string) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id && item.selectedSize === selectedSize && item.selectedColor === selectedColor);
      
      if (existingItem) {
        const newQuantity = existingItem.quantity + quantity;
        if (newQuantity > product.stock) {
            alert(`Cannot add more. Only ${product.stock} of ${product.name} available in stock.`);
            return prevCart;
        }
        return prevCart.map(item =>
          item.id === product.id && item.selectedSize === selectedSize && item.selectedColor === selectedColor
            ? { ...item, quantity: newQuantity }
            : item
        );
      }

      if (quantity > product.stock) {
        alert(`Cannot add to cart. Only ${product.stock} of ${product.name} available in stock.`);
        return prevCart;
      }
      return [...prevCart, { ...product, quantity, selectedSize, selectedColor }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(prevCart =>
        prevCart.map(item => {
          if (item.id === productId) {
            if (quantity > item.stock) {
                alert(`Cannot update quantity. Only ${item.stock} of ${item.name} available.`);
                return item; // return original item without change
            }
            return { ...item, quantity };
          }
          return item;
        })
      );
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const clearCart = () => {
    setCart([]);
    removeCoupon();
  };
  
  const applyCoupon = async (code: string): Promise<{ success: boolean; message: string }> => {
    // Note: This mock validation increments usage count in the mock API
    const coupon = await validateCoupon(code);
    if (coupon) {
      setAppliedCoupon(coupon);
      return { success: true, message: `Coupon "${coupon.code}" applied!` };
    } else {
      removeCoupon();
      return { success: false, message: 'Invalid or expired coupon code.' };
    }
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const discount = useMemo(() => {
    if (!appliedCoupon || cartTotal === 0) return 0;

    if (appliedCoupon.discountType === 'percentage') {
      return cartTotal * (appliedCoupon.discountValue / 100);
    }
    if (appliedCoupon.discountType === 'fixed') {
      // Ensure discount doesn't exceed cart total
      return Math.min(appliedCoupon.discountValue, cartTotal);
    }
    return 0;
  }, [appliedCoupon, cartTotal]);

  const finalTotal = cartTotal - discount;

  const value = {
    user,
    isAdmin,
    login,
    logout,
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    cartCount,
    cartTotal,
    discount,
    finalTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};