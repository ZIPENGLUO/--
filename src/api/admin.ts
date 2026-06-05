import request from "@/utils/request";
import type { EmotionalDiaryPage, ConsultationList, ConsultationRecordMessage, AIDashboard,ArticleUpLoadFileResult } from "@/types";

export function login(data: any) {
    return request.post("/user/login", data)
}
export function categoryTree() {
    return request.get("/knowledge/category/tree")
}
export function articPage(params: any) {
    return request.get("/knowledge/article/page", { params })
}

export function uploadFile(file: File, businessInfo: any): Promise<ArticleUpLoadFileResult> {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('businessType', 'ARTICLE')
    formData.append('businessId', businessInfo.businessId)
    formData.append('businessField', 'cover')

    return request.post("/file/upload", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    })as unknown as Promise<ArticleUpLoadFileResult>
}
export function createArticle(data: any) {
    return request.post("/knowledge/article", data)
}

export function getArticleById(id: string) {
    return request.get(`/knowledge/article/${id}`)
}

export function updateArticle(id: string, data: any) {
    return request.put(`/knowledge/article/${id}`, data)
}

export function publishArticle(id: string,data:any) {
    return request.put(`/knowledge/article/${id}/status`,data)
}

export function deleteArticle(id: string) {
    return request.delete(`/knowledge/article/${id}`)
}
export function getConversationPage(params: any): Promise<ConsultationList> {
    return request.get("/psychological-chat/sessions", { params }) as unknown as Promise<ConsultationList>;
}
export function getConversationDetail(sessionId: string): Promise<ConsultationRecordMessage[]> {
    return request.get(`/psychological-chat/sessions/${sessionId}/messages`) as unknown as Promise<ConsultationRecordMessage[]>;
}
export function getEmotionLogPage(params: any): Promise<EmotionalDiaryPage> {
    return request.get("/emotion-diary/admin/page", { params }) as unknown as Promise<EmotionalDiaryPage>;
}
export function deleteEmotionLog(id: number | string) {
    return request.delete(`/emotion-diary/admin/${id}`)
}
export function getanalyazeoverview(): Promise<AIDashboard> {
    return request.get("/data-analytics/overview") as unknown as Promise<AIDashboard>;
}

export function logout(){
    return request.post("/user/logout")
}

