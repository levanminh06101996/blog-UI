import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "../features/auth/usersSlice";
import topicsReducer from "../features/api/topicsSlice";
import postsReducer from "../features/api/postsSlice";
import usersPublicReducer from "../features/api/usersPublicSlice";
import postsPublicReducer from "../features/api/postsPublicSlice";
import postsTrendingReducer from "../features/api/postsTrendingSlice";
import postFeaturedPostsReducer from "../features/api/featuredPostsSlice";
import latestPostsReducer from "../features/api/latestPostsSlice";
import postsByKeyReducer from "../features/api/postsByKeySlice";
export const store = configureStore({
  reducer: {
    users: usersReducer,
    topics: topicsReducer,
    posts: postsReducer,
    usersPublic: usersPublicReducer,
    postsPublic: postsPublicReducer,
    postsTrending: postsTrendingReducer,
    postsFeatured: postFeaturedPostsReducer,
    latestPosts: latestPostsReducer,
    postsByKey: postsByKeyReducer,
  },
});
export default store;
