import api from "./api";

export const getAuditLogs = async () => {
  const response = await api.get("/comments");
  return response.data;
};
