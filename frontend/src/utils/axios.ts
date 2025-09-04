// frontend/utils/axios.ts
import axios from "axios";

// Adjust the backend URL to point to your Docker container (use the host machine's IP if needed)
const axiosInstance = axios.create({
  baseURL: "http://localhost:4000", // Ensure this is the correct backend URL
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
