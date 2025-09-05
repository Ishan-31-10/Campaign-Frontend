// import api from "./axios";
// import { saveAs } from "file-saver";

// export const createCampaign = (data) => api.post("/campaigns", data);
// export const getCampaign = (id) => api.get(`/campaigns/${id}`);
// export const shareCampaign = (id, data) => api.post(`/campaigns/${id}/share`, data);

// export const exportData = async (params = {}) => {
//   const res = await api.get(`/admin/exports`, { params, responseType: "blob" });
//   const filename = `export_${new Date().toISOString().slice(0,19).replace(/[:T]/g,'_')}.csv`;
//   saveAs(res.data, filename);
// };

// src/api/campaigns.js

import api from "./axios";

export const createCampaign = async (data) => {
  const res = await api.post("/campaigns", data);
  return res.data;
};

export const shareCampaign = async (id, recipients) => {
  const res = await api.post(`/campaigns/${id}/share`, { recipients });
  return res.data;
};

export const getCampaign = async (id) => {
  const res = await api.get(`/campaigns/${id}`);
  return res.data;
};

