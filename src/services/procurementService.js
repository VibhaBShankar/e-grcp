import api from "./api";

export const getProcurements = async () => {
  const response = await api.get("/posts");
  return response.data;
};