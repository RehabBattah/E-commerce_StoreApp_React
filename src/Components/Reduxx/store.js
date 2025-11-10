import { configureStore } from "@reduxjs/toolkit";  
import favouriteReducer from "./slices/favouriteSlice";    
import authReducer from "./slices/authSlice";
import cartReducer from "./slices/cartSlice";

export const store = configureStore({
  reducer: {
    favourite: favouriteReducer,
    auth: authReducer,  
    cart: cartReducer,
  },
  devTools: true,
});