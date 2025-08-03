import axios from "@/axios";

export const apiGetCategories = (query) =>
  axios({
    method: "get",
    url: "/category",
    params: query,
  });

export const apiGetCategory = (id) =>
  axios({
    method: "get",
    url: `/category/${id}`,
  });

export const apiCreateCategory = (data) =>
  axios({
    method: "post",
    url: "/category/add",
    data: data,
  });

export const apiUpdateCategory = (id, data) =>
  axios({
    method: "put",
    url: `/category/update/${id}`,
    data: data,
  });

export const apiDeleteCategory = (id) =>
  axios({
    method: "delete",
    url: `/category/delete/${id}`,
  });
