// import api from "./axios";

// export const getNotifications = (page = 1) => api.get("/notifications", { params: { page } });
// export const actOnNotification = (id, data) => api.post(`/notifications/${id}/action`, data);
// src/api/notifications.js
import api from "./axios";

export const getNotifications = async () => {
  const res = await api.get("/notifications");
  return res.data;
};

export const actOnNotification = async (id, actionData) => {
  const res = await api.post(`/notifications/${id}/action`, actionData);
  return res.data;
};
