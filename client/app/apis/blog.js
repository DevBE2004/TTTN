import axios from "@/axios";

export const apiGetBlogPosts = (query) =>
  axios({
    method: "get",
    url: "/blog",
    params: query,
  });

export const apiGetBlogPost = (id) =>
  axios({
    method: "get",
    url: `/blog/${id}`,
  });

export const apiAddBlogPost = (data) =>
  axios({
    method: "post",
    url: "/blog/add",
    data,
  });

export const apiUpdateBlogPost = (id, data) =>
  axios({
    method: "put",
    url: `/blog/update/${id}`,
    data,
  });

export const apiDeleteBlogPost = (id) =>
  axios({
    method: "delete",
    url: `/blog/delete/${id}`,
  });
