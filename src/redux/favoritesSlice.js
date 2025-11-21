import { createSlice } from "@reduxjs/toolkit";

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: [],
  reducers: {
    toggleFavorite: (state, action) => {
      const exists = state.find((p) => p.id === action.payload.id);
      if (exists) {
        return state.filter((p) => p.id !== action.payload.id);
      }
      state.push(action.payload);
    },
    removeFavorite: (state, action) => {
      return state.filter((p) => p.id !== action.payload);
    },
  },
});

export const { toggleFavorite, removeFavorite } = favoritesSlice.actions;

export default favoritesSlice.reducer;
