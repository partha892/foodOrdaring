import apiClient from "./apiClient.js";



export const addFood = async (userData) => {
  return await apiClient.customFetch("/food/:restaurantid/createfood", {
    method: "POST",
    body: JSON.stringify(userData),
  });
};
