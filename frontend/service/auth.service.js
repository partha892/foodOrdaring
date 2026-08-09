import apiClient from "./apiClient.js";

export const registerUser = async (userData) => {
  return await apiClient.customFetch("/user/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });
};

export const loginUser = async (userData) => {
  return await apiClient.customFetch("/user/login", {
    method: "POST",
    body: JSON.stringify(userData),
  });
};

export const profileUser = async (userData) => {
  return await apiClient.customFetch("/user/profile", {
    method: "GET",
  });
};

export const logoutUser = async (userData) => {
  return await apiClient.customFetch("/user/logout", {
    method: "DELETE",
  });
};