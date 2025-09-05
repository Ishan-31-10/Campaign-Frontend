import Echo from "laravel-echo";
import Pusher from "pusher-js";

window.Pusher = Pusher;

const echo = new Echo({
  broadcaster: "reverb",
  key: process.env.REACT_APP_REVERB_APP_KEY || "app-key",
  wsHost: process.env.REACT_APP_REVERB_HOST || "127.0.0.1",
  wsPort: parseInt(process.env.REACT_APP_REVERB_PORT || "8090", 10),
  forceTLS: false,
  disableStats: true,
  authEndpoint: `${process.env.REACT_APP_API_BASE || "http://127.0.0.1:8000"}/broadcasting/auth`,
  auth: {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  },
});

export default echo;
