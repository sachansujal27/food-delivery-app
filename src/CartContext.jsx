import React, { createContext, useCallback, useState } from "react";

export const CartContext = createContext({
  showCart: false,
  toggleCart: () => {},
  openCart: () => {},
  closeCart: () => {},
});

export function CartProvider({ children }) {
  const [showCart, setShowCart] = useState(false);

  const toggleCart = useCallback(() => setShowCart((prev) => !prev), []);
  const openCart = useCallback(() => setShowCart(true), []);
  const closeCart = useCallback(() => setShowCart(false), []);

  return (
    <CartContext.Provider value={{ showCart, toggleCart, openCart, closeCart }}>
      {children}
    </CartContext.Provider>
  );
}
