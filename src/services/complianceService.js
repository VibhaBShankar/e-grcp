import api from "./api";

export const getComplianceData = async () => {
  const response = await api.get("/albums");
  return response.data;
};