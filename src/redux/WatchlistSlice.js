import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  count: JSON.parse(localStorage.getItem("bookmarkedMovies"))?.length || 0
}

const watchlistCountSlice = createSlice({
  name: "watchlistCount",
  initialState,
  reducers: {
    increment: (state) => {
      state.count += 1
    },
    decrement: (state) => {
      state.count -= 1
    },
    setCount: (state, action) => {
      state.count = action.payload
    }
  }
})

export const { increment, decrement, setCount } =
  watchlistCountSlice.actions

export default watchlistCountSlice.reducer
