import { configureStore } from "@reduxjs/toolkit"
import watchlistCountReducer from "./WatchlistSlice"

export const store = configureStore({
  reducer: {
    watchlistCount: watchlistCountReducer
  }
})
