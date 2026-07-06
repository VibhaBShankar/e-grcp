import api from "./api";

export const getRisks = async () => {
  const response = await api.get("/todos");
  return response.data;
};