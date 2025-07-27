import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as httpRequest from "../../services/postsService";

export const fetchPost = createAsyncThunk(
  "postsPublic/fetchPost",
  async (slug) => {
    const res = await httpRequest.getBySlug(slug);

    return res.data;
  }
);

const postsPublicSlice = createSlice({
  name: "postsPublic",
  initialState: {
    item: null,
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPost.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPost.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.item = action.payload;
      })
      .addCase(fetchPost.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default postsPublicSlice.reducer;
