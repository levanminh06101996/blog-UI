import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "../features/auth/usersSlice";
import topicsReducer from "../features/api/topicsSlice";
import postsReducer from "../features/api/postsSlice";

export const store = configureStore({
  reducer: {
    users: usersReducer,
    topics: topicsReducer,
    posts: postsReducer,
  },
});
export default store;
