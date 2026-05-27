from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Pt


OUTPUT = "AI-VUE项目简历描述.docx"


document = Document()

styles = document.styles
styles["Normal"].font.name = "Microsoft YaHei"
styles["Normal"].font.size = Pt(10.5)

title = document.add_heading("心晴 AI 心理健康辅助平台", level=1)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER

subtitle = document.add_paragraph()
subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
run = subtitle.add_run("前端开发项目经历 | 适用于实习简历")
run.bold = True
run.font.size = Pt(11)

document.add_heading("技术栈", level=2)
document.add_paragraph(
    "Vue 3、TypeScript、Vite、Vue Router、Pinia、Element Plus、Axios、"
    "Sass/SCSS、ECharts、WangEditor、SSE / fetch-event-source、Markdown 渲染"
)

document.add_heading("项目概览", level=2)
document.add_paragraph(
    "基于 Vue 3 + TypeScript 开发的 AI 心理健康辅助系统，面向用户提供 AI 心理咨询、"
    "情绪日记、心理知识文章阅读等功能；面向管理员提供文章管理、咨询记录查看、"
    "情绪日志管理和数据分析看板。项目通过角色权限路由区分用户端与管理端，并接入"
    "后端接口完成登录鉴权、数据分页、文件上传、文章发布和 AI 流式对话等业务流程。"
)

document.add_heading("简历项目经历版本", level=2)
document.add_paragraph("心晴 AI 心理健康辅助平台｜前端开发")
document.add_paragraph(
    "Vue 3 / TypeScript / Vite / Element Plus / Axios / ECharts / Pinia"
)

items = [
    "基于 Vue 3 + TypeScript 搭建前端项目，使用 Vue Router 实现用户端与后台管理端的路由划分，并通过登录 Token 和用户角色完成基础权限控制。",
    "封装 Axios 请求实例，统一处理接口前缀、Token 注入、响应状态判断、登录过期跳转和错误提示，提升接口调用的一致性与可维护性。",
    "开发 AI 心理咨询模块，接入 SSE 流式响应接口，实现用户发送消息、AI 实时输出、会话列表、历史消息查看、会话删除和情绪分析结果展示。",
    "开发情绪日记模块，支持情绪评分、主要情绪选择、触发因素、日记内容、睡眠质量和压力等级记录，并对接后端接口提交用户情绪数据。",
    "开发心理知识库模块，支持文章分页浏览、推荐阅读、文章详情查看；后台支持文章搜索、分类筛选、新增编辑、封面上传、发布/下线和删除。",
    "使用 ECharts 实现后台数据分析看板，展示用户总数、情绪日记数量、咨询会话数量、平均情绪评分、情绪趋势、咨询统计和用户活跃趋势等数据。",
    "基于 Element Plus 封装通用页面组件，如后台布局、导航栏、侧边栏、搜索表单、页面标题、富文本编辑器和文章弹窗，提高页面复用性。",
]

for item in items:
    document.add_paragraph(item, style="List Bullet")

document.add_heading("精简版", level=2)
document.add_paragraph("心晴 AI 心理健康辅助平台｜前端开发")
document.add_paragraph(
    "技术栈：Vue 3、TypeScript、Vite、Vue Router、Pinia、Element Plus、Axios、ECharts、SSE、WangEditor"
)

short_items = [
    "开发面向用户和管理员的心理健康辅助平台，包含 AI 心理咨询、情绪日记、心理知识库、文章管理、咨询记录管理和数据分析看板等功能。",
    "封装 Axios 请求层，统一处理 Token 注入、接口响应、异常提示和登录过期跳转；结合 Vue Router 实现基于用户角色的前后台访问控制。",
    "接入 SSE 流式对话接口，实现 AI 回复实时渲染、会话历史管理、Markdown 内容展示及会话情绪分析结果展示。",
    "使用 ECharts 构建后台可视化看板，展示情绪趋势、咨询统计、用户活跃等核心指标；使用 WangEditor 支持后台知识文章富文本编辑。",
]

for item in short_items:
    document.add_paragraph(item, style="List Bullet")

document.save(OUTPUT)
print(OUTPUT)
