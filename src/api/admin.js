// src/api/admin.js
import api from "./axios";

export const exportData = async (params) => {
  const res = await api.get("/admin/exports", { params });
  return res.data;
};
