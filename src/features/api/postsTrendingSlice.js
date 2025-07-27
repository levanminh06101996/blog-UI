import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as httpRequest from "../../services/postsService";

export const fetchPostsTrending = createAsyncThunk(
  "postsTrending/fetchPostsTrending",
  async () => {
    const res = await httpRequest.getAllTrending();
    return res;
  }
);

const postsTrendingSlice = createSlice({
  name: "postsTrending",
  initialState: {
    items: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPostsTrending.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPostsTrending.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchPostsTrending.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default postsTrendingSlice.reducer;
