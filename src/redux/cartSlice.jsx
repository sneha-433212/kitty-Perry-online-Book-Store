import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  totalQuantity: 0,
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const newItem = action.payload;
      const existingItem = state.products.find(item => item.id === newItem.id);

      const itemQuantity = newItem.quantity || 1; 

      if (existingItem) {
        existingItem.quantity += itemQuantity;
        existingItem.totalPrice += newItem.price * itemQuantity;
      } else {
        state.products.push({
          id: newItem.id,
          name: newItem.name,
          price: newItem.price,
          quantity: itemQuantity,
          totalPrice: newItem.price * itemQuantity,
          image: newItem.image,
        });
      }

      state.totalPrice += newItem.price * itemQuantity;
      state.totalQuantity += itemQuantity;
    },

    removeFromCart(state, action) {
      const id = action.payload;
      const itemToRemove = state.products.find(item => item.id === id);

      if (itemToRemove) {
        state.totalPrice -= itemToRemove.totalPrice;
        state.totalQuantity -= itemToRemove.quantity;
        state.products = state.products.filter(item => item.id !== id);
      }
    },

    increaseQuantity(state, action) {
      const id = action.payload;
      const findItem = state.products.find(item => item.id === id);
      if (findItem) {
        findItem.quantity++;
        findItem.totalPrice += findItem.price;
        state.totalQuantity++;
        state.totalPrice += findItem.price;
      }
    },

    decreaseQuantity(state, action) {
      const id = action.payload;
      const findItem = state.products.find(item => item.id === id);
      if (findItem.quantity > 1) {
        findItem.quantity--;
        findItem.totalPrice -= findItem.price;
        state.totalQuantity--;
        state.totalPrice -= findItem.price;
      }
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} = cartSlice.actions;

export default cartSlice.reducer;









