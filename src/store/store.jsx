import { configureStore } from "@reduxjs/toolkit";
import  userSlice  from "../store/Reducers/userSlice";
import  cartSlice  from "../store/Reducers/cartSlice";
import  productSlice  from "../store/Reducers/productSlice";
export const store = configureStore({
    reducer:{
        userReducer:userSlice,
        cartReducer:cartSlice,
        productReducer:productSlice
    },
})
