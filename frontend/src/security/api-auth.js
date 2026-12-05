import axios from "axios";
// Attach credentials only to this application's API, never third-party URLs.
axios.interceptors.request.use(config => {
  const base = new URL((import.meta.env.VITE_API_URL || '/') || "/", window.location.origin);
  const target = new URL(config.url, config.baseURL || window.location.origin);
  if (target.origin === base.origin && target.pathname.startsWith(new URL("api/", base).pathname)) {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (user && user.token) {
        config.headers = config.headers || {};
        config.headers.Authorization = "Bearer " + user.token;
      }
    } catch (_) { /* malformed local state is not authentication */ }
  }
  return config;
});
