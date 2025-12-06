import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080", // json-server
});

export default api;
