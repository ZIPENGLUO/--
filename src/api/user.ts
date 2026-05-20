import request from "@/utils/request";

export function register(data: any) {
    return request.post("/user/add", data)
}