import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);

  const fetchCart = useCallback(async () => {
    try {
      const { data } = await api.get('/cart');
      setCart(data);
    } catch {}
  }, []);

  useEffect(() => {
    if (user?.role === 'customer') fetchCart();
    else setCart([]);
  }, [user, fetchCart]);

  const addToCart = async (productId) => {
    await api.post('/cart/add', { productId, quantity: 1 });
    fetchCart();
  };

  const updateQuantity = async (productId, quantity) => {
    await api.put('/cart/update', { productId, quantity });
    fetchCart();
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, clearCart, total, itemCount, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);