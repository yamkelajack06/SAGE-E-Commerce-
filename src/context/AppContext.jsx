import React, { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [globalState, setGlobalState] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");
    if (savedCart) {
      const cartItems = JSON.parse(savedCart);
      return {
        cartItems,
        cartCount: cartItems.reduce((total, item) => total + item.quantity, 0),
      };
    }
    return {
      cartItems: [],
      cartCount: 0,
    };
  });

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(globalState.cartItems));
  }, [globalState.cartItems]);

  const addToCart = (product) => {
    setGlobalState((prev) => {
      const existingItem = prev.cartItems.find(
        (item) => item.id === product.id
      );
      let newCartItems;

      if (existingItem) {
        newCartItems = prev.cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        newCartItems = [...prev.cartItems, { ...product, quantity: 1 }];
      }

      return {
        ...prev,
        cartItems: newCartItems,
        cartCount: newCartItems.reduce(
          (total, item) => total + item.quantity,
          0
        ),
      };
    });
  };

  const updateCartItemQuantity = (productId, newQuantity) => {
    setGlobalState((prev) => {
      let newCartItems;

      if (newQuantity <= 0) {
        newCartItems = prev.cartItems.filter((item) => item.id !== productId);
      } else {
        newCartItems = prev.cartItems.map((item) =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        );
      }

      return {
        ...prev,
        cartItems: newCartItems,
        cartCount: newCartItems.reduce(
          (total, item) => total + item.quantity,
          0
        ),
      };
    });
  };

  const removeFromCart = (productId) => {
    setGlobalState((prev) => {
      const newCartItems = prev.cartItems.filter(
        (item) => item.id !== productId
      );
      return {
        ...prev,
        cartItems: newCartItems,
        cartCount: newCartItems.reduce(
          (total, item) => total + item.quantity,
          0
        ),
      };
    });
  };

  return (
    <AppContext.Provider
      value={{
        globalState,
        addToCart,
        updateCartItemQuantity,
        removeFromCart,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
};