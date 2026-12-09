import { createSlice } from "@reduxjs/toolkit";

const feedSlice = createSlice({
  name: "feed",
  initialState: {
    feedData: [],
  },
  reducers: {
    addFeed: (state, action) => {
      state.feedData = action.payload;
    },
    removeUserFomFeed: (state, action) => {
      state.feedData = state.feedData.filter(
        (user) => user._id !== action.payload,
      );
    },
  },
});
export const { addFeed, removeUserFomFeed } = feedSlice.actions;
export default feedSlice.reducer;
