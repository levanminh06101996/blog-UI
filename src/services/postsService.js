import * as httpRequest from "../utils/httpRequest";

export const create = async (data) => {
  const res = httpRequest.post("/posts/create", data);
  return res;
};

export const getAll = async () => {
  const res = await httpRequest.get("/posts");
  return res;
};

export const getOne = async (id) => {
  const res = await httpRequest.get(`/posts/${id}`);
  return res;
};

export const update = async (id, data) => {
  const res = await httpRequest.put(`/posts/${id}`, data);
  return res;
};

export const del = async (id) => {
  const res = await httpRequest.del(`/posts/${id}`);
  return res;
};

export default {
  create,
  getAll,
  getOne,
  update,
  del,
};
