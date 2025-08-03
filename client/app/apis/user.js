import axios from "@/axios";

export const apiSignIn = (data) =>
  axios({
    method: "post",
    url: "/user/sign-in",
    data: data,
  });

export const apiSignUp = (data) =>
  axios({
    method: "post",
    url: "/user/sign-up",
    data: data,
  });

export const apiSignOut = () =>
  axios({
    method: "get",
    url: "/user/sign-out",
  });

export const apiUpdateProfile = (data) =>
  axios({
    method: "put",
    url: "/user/update-profile",
    data: data,
  });

export const apiCreateUserByAdmin = (data) =>
  axios({
    method: "post",
    url: "/user/create-by-admin",
    data: data,
  });

export const apiUpdateUserByAdmin = (id, data) =>
  axios({
    method: "put",
    url: `/user/update-by-admin/${id}`,
    data: data,
  });

export const apiDeleteUserByAdmin = (id) =>
  axios({
    method: "delete",
    url: `/user/delete-by-admin/${id}`,
  });

export const apiGetUser = (id) =>
  axios({
    method: "get",
    url: `/user/${id}`,
  });

export const apiGetUsers = (query) =>
  axios({
    method: "get",
    url: `/user`,
    params: query,
  });

export const apiGetCurrentUser = () =>
  axios({
    method: "get",
    url: `/user/current`,
  });
