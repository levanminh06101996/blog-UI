import * as httpRequest from "../utils/httpRequest";

export const create = async (data) => {
  const res = httpRequest.post("/posts/create", data);
  return res;
};

export const getBySlug = async (slug) => {
  const res = await httpRequest.get(`/posts/slug/${slug}`);
  return res;
};

export const getAll = async () => {
  const res = await httpRequest.get("/posts");
  return res;
};

export const getAllTrending = async () => {
  const res = await httpRequest.get("/topics/topics/topicTrending");
  return res.data;
};

export const getAllFeaturedPosts = async () => {
  const res = await httpRequest.get("/topics/topics/featured");
  return res.data;
};
export const getAllLatestPosts = async () => {
  const res = await httpRequest.get(`/topics/topics/latest`);
  return res.data;
};

export const getByKey = async (key) => {
  const res = await httpRequest.get(`/posts/${key}`);
  return res.data;
};

// export const getOne = async (id) => {
//   const res = await httpRequest.get(`/posts/${id}`);
//   return res;
// };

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
  getBySlug,
  update,
  del,
  getAllTrending,
  getAllFeaturedPosts,
  getAllLatestPosts,
  getByKey,
};
