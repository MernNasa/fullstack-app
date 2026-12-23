import axios from "axios"

const axiosInstance= axios.create({
    baseURL:"http://localhost:8090/v1",
    withCredentials:true
})

export default axiosInstance