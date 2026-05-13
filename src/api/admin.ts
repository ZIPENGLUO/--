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
