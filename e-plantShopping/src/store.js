import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./CartSlice";

const store = configureStore({
  reducer: { cart: cartReducer },
});

store.subscribe(() => {
  try {
    localStorage.setItem("paradise-cart", JSON.stringify(store.getState().cart.items));
  } catch {
    // The cart remains usable when browser storage is unavailable or full.
  }
});

export default store;
