// src/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000", // Update this if backend is hosted
});

export const sendMessage = (input) =>
  API.post("/chat", { input }).then((res) => res.data.response);
