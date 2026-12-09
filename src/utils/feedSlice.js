import { createSlice } from "@reduxjs/toolkit";

const feedSlice = createSlice({
  name: "feed",
  initialState: {
    feedData: null,
  },
  reducers: {
    addFeed: (state, action) => {
      state.feedData = action.payload;
    },
  },
});
export const { addFeed } = feedSlice.actions;
export default feedSlice.reducer;
