import request from "@/utils/request";

export function register(data: any) {
    return request.post("/user/add", data)
}
export function startSession(data: any) {
    return request.post(`/psychological-chat/session/start`,data)
}
