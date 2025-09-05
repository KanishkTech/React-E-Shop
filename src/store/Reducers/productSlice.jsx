import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  products:[],
}

const productSlice = createSlice({
    name:'products',
    initialState,
    reducers:{
        loadproducts:(state,action)=>{
            state.products = action.payload;
        },
        updateProduct: (state, action) => {
      const updated = action.payload;
      state.products = state.products.map((p) =>
        p.id === updated.id ? updated : p
      );
    },
    deleteProduct: (state, action) => {
      state.products = state.products.filter((p) => p.id !== action.payload);
    },
    loadLazyProduct:(state,action)=>{
      state.products = [...state.products,...action.payload]
    }
    }
})

export const {loadproducts,updateProduct,deleteProduct,loadLazyProduct} =productSlice.actions;
export default productSlice.reducer;
