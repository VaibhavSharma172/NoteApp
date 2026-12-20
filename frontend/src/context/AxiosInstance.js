import axios from "axios";

const AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    // baseURL:"http://localhost:3000/",
    withCredentials:true
})

export default AxiosInstance;