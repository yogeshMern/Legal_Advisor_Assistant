import axios from "axios";

const base = import.meta.env.VITE_API_BASE || "https://legal-advisor-assistant-back-7eee.onrender.com/api/v1";

export default {
  post: (path, data) => axios.post(base + path, data).then((r) => r.data),
};
