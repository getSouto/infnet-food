import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const adicionarAoCarrinho = (produto, quantidade) => {
    const itemExistente = cartItems.find(item => item.id === produto.id);

    if (itemExistente) {
      setCartItems(cartItems.map(item =>
        item.id === produto.id
          ? { ...item, quantidade: item.quantidade + quantidade }
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...produto, quantidade }]);
    }
  };

  const limparCarrinho = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider value={{ cartItems, adicionarAoCarrinho, limparCarrinho }}>
      {children}
    </CartContext.Provider>
  );
}