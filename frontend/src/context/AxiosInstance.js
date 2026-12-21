// import axios from "axios";

// const AxiosInstance = axios.create({
//     baseURL: import.meta.env.VITE_API_URL,
//     // baseURL:"http://localhost:3000/",
//     withCredentials:true
// })

// export default AxiosInstance;

import axios from "axios";

console.log("VITE API URL:", import.meta.env.VITE_API_URL);

const AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true
});

AxiosInstance.interceptors.request.use((config) => {
  console.log("FINAL REQUEST URL:", config.baseURL + config.url);
  return config;
});

export default AxiosInstance;