import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as httpRequest from "../../services/userService";

export const fetchUserPublic = createAsyncThunk(
  "usersPublic/fetchUserPublic",
  async (username) => {
    const res = await httpRequest.getOneUsername(username);
    return res.data;
  }
);

const UserPublicSlice = createSlice({
  name: "usersPublic",
  initialState: {
    user: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserPublic.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUserPublic.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload;
      })
      .addCase(fetchUserPublic.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default UserPublicSlice.reducer;
