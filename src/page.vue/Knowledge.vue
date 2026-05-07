<template>
    <div>
        <PageHeader title="知识文章">
            <template #buttons>
                <el-button>新建</el-button>
            </template>
        </PageHeader>
        <TableSearch :formItems="formItems" @search="handleSearch" @reset="handleReset"/>
    </div>
</template>

<script lang="ts" setup>
import PageHeader from '@/components/PageHeader.vue'
import TableSearch from '@/components/TableSearch.vue';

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
        placeholder:'请选择分类',
        options: [
            {
                label: '心理健康基础',
                value: 1
            },
            {
                label: '情绪管理',
                value:2
            }
        ]
    }

]
const handleSearch = (searchData: any) => {
    // searchData 就是 TableSearch 子组件里的 formData.value 发送过来的包裹
    console.log("准备发给后端的搜索条件：", searchData)
    
    // 以后这里会写调用后台接口的代码，比如：
    // api.getKnowledgeList(searchData).then(res => { tableData.value = res.data })
}

const handleReset = () => {
    console.log("用户点击了重置按钮，重新拉取全部数据")
    
    // 重置的时候，通常重新调用一次不带搜索条件的列表接口
    // api.getKnowledgeList().then(...)
}
</script>