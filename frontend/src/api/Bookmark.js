import { axiosInstance } from "./axiosInstance";

export const fetchBookmarks = async () => {
  const res = await axiosInstance.get("/users/fetch-bookmarks");
  return res.data.data; // already full opportunity objects
};

export const addBookmark = async (id) => {
  const res = await axiosInstance.post(`/users/add-bookmark/${id}`);
  return res.data;
};

export const removeBookmark = async (id) => {
const res = await axiosInstance.delete(`/users/remove-bookmark/${id}`);
  return res.data;  
};
