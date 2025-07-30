import * as httpRequest from "../utils/httpRequest";

export const getAll = async () => {
  const res = await httpRequest.get("/users");
  return res;
};

export const getOne = async (id) => {
  const res = await httpRequest.get(`/users/${id}`);
  return res;
};

export const getOneUsername = async (username) => {
  const res = await httpRequest.get(`/users/username/${username}`);
  return res;
};

// export const getCurrentUser = async () => {
//   const res = await httpRequest.get("/auth/me");
//   localStorage.setItem(
//     "user",
//     JSON.stringify({
//       email: res.data.email,
//       avatar: res.data.avatar,
//       username: res.data.username,
//     })
//   );
//   return res;
// };

export const getCurrentUser = async () => {
  const res = await httpRequest.get("/auth/me");
  return res;
};

export const login = async (data) => {
  const res = await httpRequest.post("/auth/login", data);
  return res;
};

export const refreshToken = async (refreshToken) => {
  const response = await httpRequest.post("/auth/refresh", {
    refresh_token: refreshToken,
  });

  return response.data;
};

export default {
  getAll,
  getOne,
  login,
  getOneUsername,
  getCurrentUser,
  refreshToken,
};
