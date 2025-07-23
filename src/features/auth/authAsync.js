import * as httpRequest from "../../utils/httpRequest";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  const res = await httpRequest.getAll();
  return res.data;
});
