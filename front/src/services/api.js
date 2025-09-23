import axios from "axios";

const base = import.meta.env.VITE_API_BASE || "http://localhost:8001/api/v1";

export default {
  post: (path, data) => axios.post(base + path, data).then((r) => r.data),
};
