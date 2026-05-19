import request from "@/utils/request";

export function login(data: any) {
    return request.post("/user/login", data)
}
export function categoryTree() {
    return request.get("/knowledge/category/tree")
}
export function articPage(params: any) {
    return request.get("/knowledge/article/page", { params })
}

export function uploadFile(file: File, businessInfo: any) {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('businessType', 'ARTICLE')
    formData.append('businessId', businessInfo.businessId)
    formData.append('businessField', 'cover')

    return request.post("/file/upload", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    })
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
export function getConversationPage(params:any){
    return request.get("/psychological-chat/sessions",{params})
}
export function getConversationDetail(sessionId:string){
    return request.get(`/psychological-chat/sessions/${sessionId}/messages`)
}
export function getEmotionLogPage(params:any){
    return request.get("/emotion-diary/admin/page",{params})
}
export function deleteEmotionLog(id:string){
    return request.delete(`/emotion-diary/admin/${id}`)
}
export function getanalyazeoverview(){
    return request.get("/data-analytics/overview")
}

export function logout(){
    return request.post("/user/logout")
}

