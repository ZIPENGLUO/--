from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor


OUTPUT = "前端实习简历模板_AI-VUE.docx"


def set_cell_border(cell, **kwargs):
    tc = cell._tc
    tc_pr = tc.get_or_add_tcPr()
    tc_borders = tc_pr.first_child_found_in("w:tcBorders")
    if tc_borders is None:
        tc_borders = OxmlElement("w:tcBorders")
        tc_pr.append(tc_borders)

    for edge in ("top", "left", "bottom", "right"):
        if edge in kwargs:
            tag = "w:{}".format(edge)
            element = tc_borders.find(qn(tag))
            if element is None:
                element = OxmlElement(tag)
                tc_borders.append(element)
            for key, value in kwargs[edge].items():
                element.set(qn("w:{}".format(key)), str(value))


def remove_table_borders(table):
    for row in table.rows:
        for cell in row.cells:
            set_cell_border(
                cell,
                top={"val": "nil"},
                bottom={"val": "nil"},
                left={"val": "nil"},
                right={"val": "nil"},
            )


def set_cell_shading(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shading = OxmlElement("w:shd")
    shading.set(qn("w:fill"), fill)
    tc_pr.append(shading)


def add_section_title(document, title):
    paragraph = document.add_paragraph()
    paragraph.paragraph_format.space_before = Pt(10)
    paragraph.paragraph_format.space_after = Pt(3)
    run = paragraph.add_run(title)
    run.bold = True
    run.font.size = Pt(14)

    border = OxmlElement("w:pBdr")
    bottom = OxmlElement("w:bottom")
    bottom.set(qn("w:val"), "single")
    bottom.set(qn("w:sz"), "6")
    bottom.set(qn("w:space"), "1")
    bottom.set(qn("w:color"), "000000")
    border.append(bottom)
    paragraph._p.get_or_add_pPr().append(border)


def add_body_text(paragraph, text, bold_prefix=None):
    paragraph.paragraph_format.line_spacing = 1.25
    paragraph.paragraph_format.space_after = Pt(3)
    if bold_prefix and text.startswith(bold_prefix):
        run = paragraph.add_run(bold_prefix)
        run.bold = True
        paragraph.add_run(text[len(bold_prefix):])
    else:
        paragraph.add_run(text)


def add_bullet(document, text):
    paragraph = document.add_paragraph()
    paragraph.paragraph_format.left_indent = Cm(0.35)
    paragraph.paragraph_format.first_line_indent = Cm(-0.35)
    paragraph.paragraph_format.line_spacing = 1.22
    paragraph.paragraph_format.space_after = Pt(2)
    paragraph.add_run(text)


document = Document()
section = document.sections[0]
section.top_margin = Cm(1.4)
section.bottom_margin = Cm(1.4)
section.left_margin = Cm(1.7)
section.right_margin = Cm(1.7)

styles = document.styles
styles["Normal"].font.name = "Microsoft YaHei"
styles["Normal"]._element.rPr.rFonts.set(qn("w:eastAsia"), "Microsoft YaHei")
styles["Normal"].font.size = Pt(10.5)

header_table = document.add_table(rows=1, cols=2)
header_table.autofit = False
header_table.columns[0].width = Cm(13.2)
header_table.columns[1].width = Cm(2.6)
remove_table_borders(header_table)

left = header_table.cell(0, 0)
right = header_table.cell(0, 1)
left.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP
right.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP

name = left.paragraphs[0]
name.paragraph_format.space_after = Pt(5)
name_run = name.add_run("你的姓名")
name_run.bold = True
name_run.font.size = Pt(18)

info = left.add_paragraph()
info.paragraph_format.line_spacing = 1.25
info.add_run("电话：")
info.add_run("请输入手机号")
info.add_run("    邮箱：")
info.add_run("请输入邮箱")

intent = left.add_paragraph()
intent.paragraph_format.line_spacing = 1.25
intent.add_run("应届毕业生    意向岗位：前端开发实习生")

photo_table = right.add_table(rows=1, cols=1)
photo_cell = photo_table.cell(0, 0)
photo_cell.width = Cm(2.5)
photo_cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
set_cell_shading(photo_cell, "F2F2F2")
set_cell_border(
    photo_cell,
    top={"val": "single", "sz": "6", "color": "D9D9D9"},
    bottom={"val": "single", "sz": "6", "color": "D9D9D9"},
    left={"val": "single", "sz": "6", "color": "D9D9D9"},
    right={"val": "single", "sz": "6", "color": "D9D9D9"},
)
photo_p = photo_cell.paragraphs[0]
photo_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
photo_p.paragraph_format.space_before = Pt(30)
photo_p.paragraph_format.space_after = Pt(30)
photo_run = photo_p.add_run("证件照\n位置")
photo_run.font.color.rgb = RGBColor(120, 120, 120)
photo_run.font.size = Pt(10)

add_section_title(document, "教育经历")
edu = document.add_table(rows=1, cols=3)
remove_table_borders(edu)
edu.columns[0].width = Cm(5)
edu.columns[1].width = Cm(5)
edu.columns[2].width = Cm(5)
edu.cell(0, 0).paragraphs[0].add_run("你的大学").bold = True
edu.cell(0, 1).paragraphs[0].add_run("软件工程 / 计算机相关专业    本科")
time_p = edu.cell(0, 2).paragraphs[0]
time_p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
time_run = time_p.add_run("202X-09 ~ 202X-07")
time_run.font.color.rgb = RGBColor(120, 120, 120)

add_section_title(document, "专业技能")
skills = [
    "熟悉 HTML、CSS、JavaScript、TypeScript，能够使用 Vue 3 进行组件化前端开发。",
    "熟悉 Vue Router、Pinia、Axios 等 Vue 技术生态，具备前端路由、状态管理和接口封装经验。",
    "熟悉 Element Plus 组件库，能够完成后台管理系统、表格筛选、弹窗表单、分页列表等常见业务页面开发。",
    "了解 ECharts 数据可视化、SSE 流式响应、富文本编辑器和 Markdown 内容渲染等前端应用场景。",
    "熟悉 Vite 项目构建流程，具备 TypeScript 单文件组件开发和基础工程化实践经验。",
]
for skill in skills:
    add_bullet(document, skill)

add_section_title(document, "项目经历")
project_table = document.add_table(rows=1, cols=2)
remove_table_borders(project_table)
project_table.columns[0].width = Cm(10)
project_table.columns[1].width = Cm(5.4)
p0 = project_table.cell(0, 0).paragraphs[0]
p0.add_run("心晴 AI 心理健康辅助平台").bold = True
p1 = project_table.cell(0, 1).paragraphs[0]
p1.alignment = WD_ALIGN_PARAGRAPH.RIGHT
p1_run = p1.add_run("2026-04 ~ 2026-05")
p1_run.font.color.rgb = RGBColor(120, 120, 120)

role = document.add_paragraph()
role.add_run("前端开发    Vue 3 / TypeScript / Vite / Element Plus / Axios / ECharts / Pinia")
role.runs[0].font.color.rgb = RGBColor(90, 90, 90)

overview = document.add_paragraph()
add_body_text(
    overview,
    "项目概览：基于 Vue 3 + TypeScript 开发的 AI 心理健康辅助系统，面向用户提供 AI 心理咨询、情绪日记、心理知识文章阅读等功能；面向管理员提供文章管理、咨询记录查看、情绪日志管理和数据分析看板。",
    "项目概览：",
)

project_items = [
    "1. 基于 Vue Router 实现用户端与后台管理端的路由划分，并结合 Token 和用户角色完成基础权限控制。",
    "2. 封装 Axios 请求实例，统一处理接口前缀、Token 注入、响应状态判断、登录过期跳转和错误提示。",
    "3. 开发 AI 心理咨询模块，接入 SSE 流式响应接口，实现用户发送消息、AI 实时输出、历史会话查看和情绪分析结果展示。",
    "4. 开发情绪日记模块，支持情绪评分、主要情绪选择、触发因素、日记内容、睡眠质量和压力等级记录。",
    "5. 开发心理知识库和后台文章管理模块，支持文章分页浏览、推荐阅读、富文本编辑、封面上传、发布/下线和删除。",
    "6. 使用 ECharts 实现后台数据分析看板，展示用户数量、咨询会话、情绪趋势和用户活跃趋势等核心指标。",
]
for item in project_items:
    add_bullet(document, item)

add_section_title(document, "校园经历 / 实习经历")
placeholder = document.add_paragraph()
add_body_text(
    placeholder,
    "可填写课程设计、社团经历、竞赛经历或实习经历。建议突出你负责的工作、使用的技术、遇到的问题和最终结果。",
)

for paragraph in document.paragraphs:
    for run in paragraph.runs:
        run.font.name = "Microsoft YaHei"
        run._element.rPr.rFonts.set(qn("w:eastAsia"), "Microsoft YaHei")

document.save(OUTPUT)
print(OUTPUT)
