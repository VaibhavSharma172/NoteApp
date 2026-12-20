import axios from "axios";

const AxiosInstance = axios.create({
    baseURL:"noteapp-production-160bbbcd.up.railway.app",
    // baseURL:"http://localhost:3000/",
    withCredentials:true
})

export default AxiosInstance;