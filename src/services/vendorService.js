import api from "./api";

export const getVendors = async () => {
  const response = await api.get("/users");
  return response.data;
};