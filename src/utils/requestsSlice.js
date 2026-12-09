import { createSlice } from "@reduxjs/toolkit";

const requestsSlice = createSlice({
  name: "requests",
  initialState: {
    requests: [],
  },
  reducers: {
    getRequests: (state, action) => {
      state.requests = action.payload;
    },
    removeUserFomRequests: (state, action) => {
      state.requests = state.requests.filter(
        (request) => request.senderId._id !== action.payload,
      );
    },
  },
});
export const { getRequests, removeUserFomRequests } = requestsSlice.actions;
export default requestsSlice.reducer;
