<template>
    <div>
        <PageHeader title="知识文章">
            <template #buttons>
                <el-button type="primary" @click="handleEdit({})">新建</el-button>
            </template>
        </PageHeader>
        <TableSearch :formItems="formItems" @search="handleSearch" @reset="handleReset"/>
        <el-table :data="tableData" style="width: 100%; margin-top: 25px;">
            <el-table-column prop="title" label="文章标题" min-width="180" />
            <el-table-column prop="categoryId" label="分类" min-width="120">
                <template #default="scope">
                    {{ categoryMap[scope.row.categoryId] || scope.row.categoryId }}
                </template>
            </el-table-column>
            <el-table-column prop="authorName" label="作者" min-width="120" />
            <el-table-column prop="readCount" label="阅读量" min-width="80" />
            <el-table-column prop="updatedAt" label="发布时间" min-width="180">
                <template #default="scope">
                    <span v-if="scope.row.publishedAt">{{ scope.row.publishedAt }}</span>
                    <span v-else style="color: #999;">未发布</span>
                </template>
            </el-table-column>
            <el-table-column label="操作" min-width="250" fixed="right">
                <template #default="scope">
                    <el-button text @click="handleEdit(scope.row)" type="primary">编辑</el-button>
                    <el-button @click="handlePublish(scope.row)" v-if="scope.row.status===0||scope.row.status===2" text type="success">发布</el-button>
                    <el-button @click="handleUnpublish(scope.row)" v-if="scope.row.status===1" text type="warning">下线</el-button>
                    <el-button @click="handleDelete(scope.row)" text type="danger">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
        <el-pagination 
            style="margin-top:25px"
            layout="prev, pager, next"
            :total="pagination.total"
            :page-size="pagination.size" 
            @current-change="handleCurrentChange"            
        />
        <ArticleDialog v-model:modelValue="dialogVisible" :currentArticle="currentArticle" :categories="categoryList" @success="handleSuccess"></ArticleDialog>
    </div>
</template>

<script lang="ts" setup>
import { ElMessageBox,ElMessage } from 'element-plus';
import { onMounted, reactive, ref } from 'vue';
import PageHeader from '@/components/PageHeader.vue'
import TableSearch from '@/components/TableSearch.vue';
import ArticleDialog from '@/components/ArticleDialog.vue'
import { categoryTree,articPage,getArticleById,publishArticle,deleteArticle} from '@/api/admin';




const categoryMap = reactive<Record<number, string>>({});
const categoryList = ref<any>([]);
const dialogVisible = ref(false)
const currentArticle = ref<any>({})

const formItems = [
    {
        comp: 'input',
        prop: 'title',
        label: '文章标题',
        placeholder: '请输入文章标题'
    },
    {
        comp: 'select',
        prop: 'category',
        label: '分类',
        placeholder: '请选择分类',
        options:[]
    },
    {
        comp: 'select',
        prop: 'status',
        label: '状态',
        placeholder: '请选择状态',
        options: [
            {label:'草稿',value:'0'},
            {label:'已发布',value:'1'},
            {label:'已下架',value:'2'}
        ]
    }
]

const tableData=ref([])
const pagination = reactive({
    currentPage: 1,
    size: 10,
    total:0
})

const handleCurrentChange=(page:number)=>{
    pagination.currentPage=page
    handleSearch()
}

const handleSearch = async (searchData: any = {}) => {
    console.log("准备发给后端的搜索条件：", searchData)

    const params = {
        ...pagination,
        ...searchData
    }
    const{records, total} = await articPage(params) as any
    tableData.value=records
    pagination.total=total
}


onMounted(async()=>{
    const data = await categoryTree()
    console.log('data',data)
    categoryList.value = (data as any).map((item: any) => {
        categoryMap[item.id] = item.categoryName
        return {
            label: item.categoryName,
            value: item.id
        }
    })
    formItems[1].options = categoryList.value
    handleSearch()
})
const handleReset = () => {
    console.log("用户点击了重置按钮，重新拉取全部数据")
    
    // 重置的时候，通常重新调用一次不带搜索条件的列表接口
    // api.getKnowledgeList().then(...)
}
const handleSuccess=()=>{
    handleSearch()
    dialogVisible.value=false
}
const handleEdit = async (row: any) => {
    if (!row.id) {
        dialogVisible.value = true
        currentArticle.value = {}
    } else {
        const data = await getArticleById(row.id) as any
        console.log('文章详情', data)
        currentArticle.value = data
        dialogVisible.value = true
    }  
}
const handlePublish = async (row: any) => {
    await ElMessageBox.confirm(
        "确认发布文章吗",
        "提示",
        {
            confirmButtonText:'确定',
            cancelButtonText:'取消',
            type:'success',
        }
    )
    ElMessage.success('发布成功')
    await publishArticle(row.id, { status: 1 })
    handleSearch()
}
const handleUnpublish = async (row: any) => {
    await ElMessageBox.confirm(
        "确认下架文章吗",
        "提示",
        {
            confirmButtonText:'确定',
            cancelButtonText:'取消',
            type:'warning',
        }
    )
    ElMessage.success('下架成功')
    await publishArticle(row.id, { status: 2 })
    handleSearch()
}
const handleDelete = async (row: any) => {
    try{
    await ElMessageBox.confirm(
        "确认删除文章吗",
        "提示",
        {
            confirmButtonText:'确定',
            cancelButtonText:'取消',
            type:'error',
        }
    )
    ElMessage.success('删除成功')
    await deleteArticle(row.id)
    handleSearch()
    }catch(error){
        if (error === 'cancel') {
      return
    }
    ElMessage.error('删除失败')
    }
}
</script>