import { createSlice } from "@reduxjs/toolkit";

const initialState = { FavouriteItems: [] };

const favouriteSlice = createSlice({
  name: "favourite",
  initialState,
  reducers: {
    addFavourite: (state, action) => {
      state.FavouriteItems.push(action.payload);
    },
    removeFavourite: (state, action) => {
      state.FavouriteItems = state.FavouriteItems.filter(
        (item) => item.id !== action.payload
      );
    },
  },
});

export const { addFavourite, removeFavourite } = favouriteSlice.actions;
export default favouriteSlice.reducer;
