import { configureStore } from "@reduxjs/toolkit";
import cartSlice from "./cartSlice";
import productSlice from "./productSlice";

const loadCartFromLocalStorage = () => {
  try {
    const serialized = localStorage.getItem('cart');
    if (!serialized) return undefined;
    return JSON.parse(serialized);
  } catch (err) {
    console.warn('Failed to load cart from localStorage', err);
    return undefined;
  }
};

const saveCartToLocalStorage = (cartState) => {
  try {
    const serialized = JSON.stringify(cartState);
    localStorage.setItem('cart', serialized);
  } catch (err) {
    console.warn('Failed to save cart to localStorage', err);
  }
};


const persistedCart = loadCartFromLocalStorage();

const preloadedState = persistedCart ? { cart: persistedCart } : undefined;

const store = configureStore({
  reducer: {
    cart: cartSlice,
    product: productSlice
  },

  ...(preloadedState ? { preloadedState } : {})
});

store.subscribe(() => {
  try {
    const state = store.getState();
    saveCartToLocalStorage(state.cart);
  } catch (err) {
   
  }
});

export default store;
