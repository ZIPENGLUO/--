import request from "@/utils/request";
import type { ConsultationRecordMessage, CurrentEmotion, StartSessionResult,SessionList, ArticleList } from "@/types";
export function register(data: any) {
    return request.post("/user/add", data)
}
export function startSession(data: any): Promise<StartSessionResult> {
    return request.post(`/psychological-chat/session/start`, data) as unknown as Promise<StartSessionResult>;
}
export function getSessionList(params: any):Promise<SessionList> {
    return request.get(`/psychological-chat/sessions`,{params})as unknown as Promise<SessionList>
}
export function deleteSession(sessionId: string) {
    return request.delete(`/psychological-chat/sessions/${sessionId}`)
}
export function getConversationDetail(sessionId: string): Promise<ConsultationRecordMessage[]> {
  return request.get(`/psychological-chat/sessions/${sessionId}/messages`) as unknown as Promise<ConsultationRecordMessage[]>;
}
export function getSessionEmotion(sessionId: string): Promise<CurrentEmotion> {
  return request.get(`/psychological-chat/session/${sessionId}/emotion`) as unknown as Promise<CurrentEmotion>;
}
export function submitDiary(data: any) {
    return request.post("/emotion-diary",data)
}
export function getRecommendList(params: any): Promise<ArticleList> {
    return request.get("/knowledge/article/page",{params}) as unknown as Promise<ArticleList>
}
export function getArticleList() {
    return request.get("/article/list")
}
export function getKnowledgeDetail(articleId: string) {
    return request.get(`/knowledge/article/${articleId}`)
}


