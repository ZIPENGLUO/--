import axios from "axios";
import router from '@/router'
import { ElMessage } from "element-plus";

const request = axios.create({
    baseURL: "/api",
    timeout: 5000,
})

// 请求拦截器  

request.interceptors.request.use(config => {
    // 对请求数据做处理
    const token = localStorage.getItem('token')
    if (token) {
        config.headers['token'] = token
    }
    return config
}, error => {
    // 对请求错误做处理
    return Promise.reject(error)
})
//响应拦截器
request.interceptors.response.use(response => {
    const { data, config } = response
    // 对响应数据做处理（注意：这里用 == 而不是 ===，因为后端有可能返回字符串 '200'）
    if (data.code == 200) {
        return data.data
    } else if (data.code == -1) {
        // 修复 TS 报错：因为 config.url 可能为 undefined，所以需要先判断它是否存在
        if (config.url && !config.url.includes('/login') && !config.url.includes('/user/add')) {
            ElMessage.error(data.msg || "登录过期，请重新登录")
            localStorage.removeItem('token')
            localStorage.removeItem('userInfo')
            router.push('/auth/login')
            return Promise.reject(new Error(data.msg || "登录过期，请重新登录"))
        } else {
            ElMessage.error(data.msg || "请求失败")
            return Promise.reject(new Error(data.msg || "网络请求异常，请稍后重试"))
        }
    }
    return response.data
}, error => {
    // 对响应错误做处理
    return Promise.reject(error)
})

export default request
