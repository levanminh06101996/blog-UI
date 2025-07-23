import * as httpRequest from "../utils/httpRequest";

export const getCurrentUser = async () => {
  const res = await httpRequest.get("/auth/me");
  return res;
};

export const login = async (data) => {
  const res = await httpRequest.post("/auth/login", data);
  return res;
};

export const register = async (data) => {
  const res = await httpRequest.post("/auth/register", data);
  return res;
};

export const refreshToken = async (refreshToken) => {
  const response = await httpRequest.post("/auth/refresh", {
    refresh_token: refreshToken,
  });

  return response.data;
};

export const resetPassword = async (data) => {
  const res = await httpRequest.post("/auth/reset-password", data);
  return res;
};

export const forgotPassword = async (data) => {
  const res = await httpRequest.post("/auth/forgot-password", data);
  return res;
};

export default {
  getCurrentUser,
  login,
  register,
  refreshToken,
  resetPassword,
  forgotPassword,
};
