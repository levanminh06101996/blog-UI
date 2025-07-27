import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as httpRequest from "../../services/postsService";

export const fetchLatestPosts = createAsyncThunk(
  "latestPosts/fetchLatestPosts",
  async () => {
    const res = await httpRequest.getAllLatestPosts();
    return res;
  }
);

const latestPostsSlice = createSlice({
  name: "latestPosts",
  initialState: {
    items: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLatestPosts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchLatestPosts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchLatestPosts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default latestPostsSlice.reducer;
