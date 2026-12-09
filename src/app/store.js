import { configureStore } from "@reduxjs/toolkit";
import userSlice from "@/features/auth/userSlice";
import feedSlice from "@/features/discovery/feedSlice";
import connectionSlice from "@/features/connections/connectionSlice";
import requestsSlice from "@/features/requests/requestsSlice";

const store = configureStore({
  reducer: {
    user: userSlice,
    feed: feedSlice,
    connections: connectionSlice,
    requests: requestsSlice,
  },
});

export default store;
