import request from "@/utils/request";

export function register(data: any) {
    return request.post("/user/add", data)
}
export function startSession(data: any) {
    return request.post(`/psychological-chat/session/start`,data)
}
export function getSessionList(params: any) {
    return request.get(`/psychological-chat/sessions`,{params})
}
export function deleteSession(sessionId: string) {
    return request.delete(`/psychological-chat/sessions/${sessionId}`)
}
export function getConversationDetail(sessionId: string) {
  return request.get(`/psychological-chat/sessions/${sessionId}/messages`);
}
export function getSessionEmotion(sessionId: string) {
  return request.get(`/psychological-chat/session/${sessionId}/emotion`);
}
export function submitDiary(data: any) {
    return request.post("/emotion-diary",data)
}
export function getRecommendList(params: any) {
    return request.get("/knowledge/article/page",{params})
}
export function getArticleList() {
    return request.get("/article/list")
}
export function getKnowledgeDetail(articleId: string) {
    return request.get(`/knowledge/article/${articleId}`)
}


