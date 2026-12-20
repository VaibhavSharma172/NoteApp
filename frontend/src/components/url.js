import axios from "axios"

const BACKEND_URL = axios.create({
    baseURL:"https://noteapp-production-160bbbcd.up.railway.app"
    // baseURL:"http://localhost:3000"
})

export default BACKEND_URL