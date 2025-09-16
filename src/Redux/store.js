// store.js
import { configureStore } from "@reduxjs/toolkit";

import { moviesReducer } from "./Reducers/GetData";
import { themeReducer } from "./Reducers/DarkAndLight";
import { favoritesReducer } from "./Reducers/FavoritesReducer";


export const store = configureStore({
  reducer: {
    theme: themeReducer,
    favorites: favoritesReducer,
    movies: moviesReducer,
  },
});
