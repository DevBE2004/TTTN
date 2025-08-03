import axios from "@/axios";

export const apiAddComment = (data) =>
  axios({
    method: "post",
    url: "/comment/add",
    data: data,
  });

export const apiUpdateComment = (id, data) =>
  axios({
    method: "put",
    url: `/comment/update/${id}`,
    data: data,
  });

export const apiDeleteComment = (id) =>
  axios({
    method: "delete",
    url: `/comment/delete/${id}`,
  });

export const apiGetComment = (id) =>
  axios({
    method: "get",
    url: `/comment/${id}`,
  });

export const apiGetComments = (query) =>
  axios({
    method: "get",
    url: "/comment/",
    params: query,
  });
