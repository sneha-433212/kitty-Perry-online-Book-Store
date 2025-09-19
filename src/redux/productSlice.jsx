import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  searchTerm: '',
  filterData: [],
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setProducts(state, action) {
      state.products = action.payload;
      state.filterData = action.payload;
    },
    setSearchTerm(state, action) {

      const term = (action.payload || '').toString().trim().toLowerCase();
      state.searchTerm = term;

      if (!term) {
        state.filterData = state.products;
        return;
      }

      
      state.filterData = state.products.filter((product) => {
        const name = (product.name || product.title || '').toString().toLowerCase();
        return name.startsWith(term);
      });
    },
  },
});

export const { setProducts, setSearchTerm } = productSlice.actions;
export default productSlice.reducer;
