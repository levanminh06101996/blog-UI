import * as httpRequest from "../utils/httpRequest";

export const getAll = async () => {
  const res = await httpRequest.get("/users");
  return res;
};

export const getOne = async (id) => {
  const res = await httpRequest.get(`/users/${id}`);
  return res;
};

export default {
  getAll,
  getOne,
};
