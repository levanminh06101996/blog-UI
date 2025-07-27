import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as httpRequest from "../../services/postsService";

export const fetchFeaturedPosts = createAsyncThunk(
  "featuredPosts/fetchFeaturedPosts",
  async () => {
    const res = await httpRequest.getAllFeaturedPosts();
    return res;
  }
);

const featuredPostsSlice = createSlice({
  name: "postsFeatured",
  initialState: {
    items: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFeaturedPosts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchFeaturedPosts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchFeaturedPosts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default featuredPostsSlice.reducer;
