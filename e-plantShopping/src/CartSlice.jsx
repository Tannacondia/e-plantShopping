import { createSlice } from "@reduxjs/toolkit";

const readCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem("paradise-cart") || "[]");
    return Array.isArray(saved) ? saved.filter((item) => item?.id && Number.isFinite(item.price) && Number.isInteger(item.quantity) && item.quantity > 0) : [];
  } catch {
    return [];
  }
};

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: readCart() },
  reducers: {
    addItem(state, action) {
      const found = state.items.find((item) => item.id === action.payload.id);
      if (found) found.quantity += 1;
      else state.items.push({ ...action.payload, quantity: 1 });
    },
    incrementQuantity(state, action) {
      const item = state.items.find((product) => product.id === action.payload);
      if (item) item.quantity += 1;
    },
    decrementQuantity(state, action) {
      const item = state.items.find((product) => product.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
      else state.items = state.items.filter((product) => product.id !== action.payload);
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
  },
});

export const { addItem, incrementQuantity, decrementQuantity, removeFromCart } = cartSlice.actions;
export const addToCart = addItem;
export default cartSlice.reducer;
