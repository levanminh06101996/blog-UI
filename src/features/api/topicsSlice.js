import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as httpRequest from "../../services/topicsService";

export const fetchTopics = createAsyncThunk("topics/fetchTopics", async () => {
  const res = await httpRequest.getAll();
  return res.data;
});

const topicsSlice = createSlice({
  name: "topics",
  initialState: {
    items: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTopics.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchTopics.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchTopics.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default topicsSlice.reducer;
