import { createSlice } from "@reduxjs/toolkit";

const connectionSlice = createSlice({
  name: "connections",
  initialState: {
    connections: null,
  },
  reducers: {
    addConnections: (state, action) => {
      state.connections = action.payload;
    },
  },
});
export const { addConnections } = connectionSlice.actions;
export default connectionSlice.reducer;
