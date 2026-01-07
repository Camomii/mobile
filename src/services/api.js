import axios from "axios";

export const API_URL = "http://192.168.129.188:3001"; // 

const api = axios.create({
  baseURL: API_URL,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
