import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as httpRequest from "../../services/postsService";

export const fetchPostByKey = createAsyncThunk(
  "postsByKey/fetchPostByKey",
  async (key) => {
    const res = await httpRequest.getByKey(key);
    return res;
  }
);

const postsByKeySlice = createSlice({
  name: "postsByKey",
  initialState: {
    item: null,
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPostByKey.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPostByKey.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.item = action.payload;
      })
      .addCase(fetchPostByKey.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default postsByKeySlice.reducer;
