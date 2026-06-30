import React, { createContext, useState, useContext, useEffect } from 'react';
import { api } from '../services/api';
import { useUser } from './UserContext';
import { wines as localWines } from '../data/wines';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { currentUser } = useUser();
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('bodega_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const uploadCartToAPI = async (currentCart) => {
    const token = localStorage.getItem('bodega_token');
    if (!token) return;
    try {
      const apiItems = currentCart.map(item => ({
        productoId: item.id,
        cantidad: item.quantity,
        data: {
          name: item.name,
          price: item.price,
          image: item.image,
          line: item.line,
          variety: item.variety,
          description: item.description
        }
      }));
      await api.cart.saveCart(apiItems);
    } catch (err) {
      console.error('Error al subir carrito a la API:', err);
    }
  };

  // 1. Sincronizar desde la API cuando el usuario inicia sesión
  useEffect(() => {
    const syncCartFromAPI = async () => {
      if (currentUser) {
        try {
          const apiCart = await api.cart.getCart();
          if (apiCart && apiCart.items && apiCart.items.length > 0) {
            const formattedItems = apiCart.items.map(item => {
              const name = item.data?.name || item.data?.nombre || '';
              let imageResolved = item.data?.image || item.data?.imagen || '';

              if (!imageResolved || !(imageResolved.startsWith('http://') || imageResolved.startsWith('https://') || imageResolved.startsWith('data:')) || imageResolved.includes('algunaimagen.png')) {
                const localMatch = localWines.find(w => w.name.toLowerCase() === name.toLowerCase());
                if (localMatch) {
                  imageResolved = localMatch.image;
                }
              }

              return {
                id: item.productoId,
                quantity: item.cantidad,
                name,
                price: Number(item.data?.price || item.data?.precio || 0),
                image: imageResolved,
                line: item.data?.line || '',
                variety: item.data?.variety || '',
                description: item.data?.description || ''
              };
            });
            setCart(formattedItems);
            localStorage.setItem('bodega_cart', JSON.stringify(formattedItems));
          } else if (cart.length > 0) {
            // Subir carrito local si la API está vacía
            await uploadCartToAPI(cart);
          }
        } catch (err) {
          console.error('Error al sincronizar carrito desde la API:', err);
        }
      } else {
        // Limpiar carrito si se desloguea
        setCart([]);
      }
    };
    syncCartFromAPI();
  }, [currentUser]);

  // Agregar al carrito
  const addToCart = (wine) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === wine.id);
      let nextCart;
      if (existing) {
        if (existing.quantity >= wine.stock) {
          alert(`No se pueden añadir más unidades de ${wine.name}. Stock máximo alcanzado (${wine.stock}).`);
          return prevCart;
        }
        nextCart = prevCart.map(item =>
          item.id === wine.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        if (wine.stock <= 0) {
          alert(`Lo sentimos, ${wine.name} no tiene stock disponible.`);
          return prevCart;
        }
        nextCart = [...prevCart, { ...wine, quantity: 1 }];
      }
      localStorage.setItem('bodega_cart', JSON.stringify(nextCart));
      uploadCartToAPI(nextCart);
      return nextCart;
    });
  };

  // Quitar del carrito
  const removeFromCart = (id) => {
    setCart(prevCart => {
      const nextCart = prevCart.filter(item => item.id !== id);
      localStorage.setItem('bodega_cart', JSON.stringify(nextCart));
      uploadCartToAPI(nextCart);
      return nextCart;
    });
  };

  // Cambiar cantidad
  const updateQuantity = (id, amount) => {
    setCart(prevCart => {
      let maxReached = false;
      const nextCart = prevCart.map(item => {
        if (item.id === id) {
          const newQty = item.quantity + amount;
          if (newQty > item.stock) {
            maxReached = true;
            return item;
          }
          return { ...item, quantity: Math.max(1, newQty) };
        }
        return item;
      });

      if (maxReached) {
        const item = prevCart.find(i => i.id === id);
        alert(`No se pueden añadir más unidades de ${item.name}. Stock máximo alcanzado (${item.stock}).`);
        return prevCart;
      }

      localStorage.setItem('bodega_cart', JSON.stringify(nextCart));
      uploadCartToAPI(nextCart);
      return nextCart;
    });
  };

  const clearCart = async () => {
    setCart([]);
    localStorage.removeItem('bodega_cart');
    const token = localStorage.getItem('bodega_token');
    if (token) {
      try {
        await api.cart.clearCart();
      } catch (err) {
        console.error('Error al vaciar el carrito de la API:', err);
      }
    }
  };

  // Obtener total de items
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Obtener precio total
  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, totalItems, totalPrice, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

