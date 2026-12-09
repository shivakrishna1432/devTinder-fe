import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: null,
    justSignedUp: false,
  },
  reducers: {
    addUser: (state, action) => {
      state.user = action.payload;
      state.justSignedUp = false;
    },
    addSignupUser: (state, action) => {
      state.user = action.payload;
      state.justSignedUp = true;
    },
    clearSignupRedirect: (state) => {
      state.justSignedUp = false;
    },
    removeUser: (state) => {
      state.user = null;
      state.justSignedUp = false;
    },
  },
});
export const {
  addUser,
  addSignupUser,
  clearSignupRedirect,
  removeUser,
} = userSlice.actions;
export default userSlice.reducer;
