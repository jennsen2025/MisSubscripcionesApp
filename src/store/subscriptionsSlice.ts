// src/store/subscriptionsSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Subscription {
  id: string;
  name: string;
  price: number;
  category: string;
  date: string;
}

interface SubscriptionsState {
  list: Subscription[];
}

const initialState: SubscriptionsState = {
  list: [],
};

const subscriptionsSlice = createSlice({
  name: "subscriptions",
  initialState,
  reducers: {
    addSubscription: (state, action: PayloadAction<Subscription>) => {
      state.list.push(action.payload);
    },
    removeSubscription: (state, action: PayloadAction<string>) => {
      state.list = state.list.filter((sub) => sub.id !== action.payload);
    },
    // opcional: reemplazar lista completa (útil para pruebas)
    setSubscriptions: (state, action: PayloadAction<Subscription[]>) => {
      state.list = action.payload;
    },
  },
});

export const { addSubscription, removeSubscription, setSubscriptions } = subscriptionsSlice.actions;
export default subscriptionsSlice.reducer;
