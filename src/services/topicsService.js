import * as httpRequest from "../utils/httpRequest";

export const create = async (data) => {
  const res = await httpRequest.post("/topics/create", data);
  return res;
};

export const getAll = async () => {
  const res = await httpRequest.get("/topics");
  return res;
};

export const getOne = async (id) => {
  const res = await httpRequest.get(`/topics/${id}`);
  return res;
};

export const update = async (id, data) => {
  const res = await httpRequest.put(`/topics/${id}`, data);
  return res;
};
export const del = async (id) => {
  const response = await httpRequest.del(`/topics/${id}`);
  return response;
};

export default {
  create,
  getAll,
  getOne,
  update,
  del,
};
