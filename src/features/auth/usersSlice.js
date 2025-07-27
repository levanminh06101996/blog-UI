import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as httpRequest from "../../services/userService";

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials) => {
    const res = await httpRequest.login(credentials);
    return res;
  }
);

export const fetchUserInfo = createAsyncThunk("users/fetchUsers", async () => {
  const res = await httpRequest.getCurrentUser();
  return res.data;
});

const usersSlice = createSlice({
  name: "users",
  initialState: {
    user: [],
    status: "idle",
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      localStorage.removeItem("token");
      localStorage.removeItem("refresh_token");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        console.log("actionPayload ", action.payload);
        localStorage.setItem("token", action.payload.data.access_token);
        localStorage.setItem(
          "refresh_token",
          action.payload.data.refresh_token
        );
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(fetchUserInfo.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUserInfo.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload;
      })
      .addCase(fetchUserInfo.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { logout } = usersSlice.actions;

export default usersSlice.reducer;
