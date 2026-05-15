<template>
    <div>
        <PageHeader title="情绪日志" />
        <TableSearch :formItems="formItem" @handleSearch="handleSearch" />
        <el-table :data="tableData" style="width: 100%">
            <el-table-column prop="id" label="ID" min-width="50" />
             <el-table-column  label="用户" min-width="50" >
                <template #default="scope">
                    <el-avatar>{{ scope.row.nickname }}</el-avatar>
                </template>
             </el-table-column>
             <el-table-column prop="diaryDate" label="记录日期" min-width="60" />
             <el-table-column   label="情绪评分" >
                <template #default="scope">
                    <el-rate v-model="scope.row.moodScore" :max="10" disabled />
                </template>
             </el-table-column>
             <el-table-column  label="生活指标" min-width="50" >
                <template #default="scope">
                    <div>睡眠:{{ scope.row.sleepQuality }}/5</div>                   
                </template>
             </el-table-column>
             <el-table-column prop="emotionTriggers" label="情绪触发因素" min-width="40" />
             <el-table-column prop="diaryContentPreview" label="日记内容" min-width="100" />
              <el-table-column  label="操作" min-width="100" >
                <template #default="scope">
                    <el-button type="primary" text  >查看</el-button>
                    <el-button type="danger" text  >删除</el-button>
                </template>
             </el-table-column>
        </el-table>
    </div>
</template>

<script lang="ts" setup>
import PageHeader from "@/components/PageHeader.vue";
import TableSearch from "@/components/TableSearch.vue";
import { getEmotionLogPage } from "@/api/admin";
import { ref, reactive, onMounted } from "vue";

const tableData = ref([])
const pagination = reactive({
  currentPage: 1,
  size: 10,
  total: 0,
})
const formItem = [
    {
        label:'用户ID',
        prop:'userId',
        comp:'input',
        placeholder:'请输入用户ID',
    },
    {
        label:'情绪',
        prop:'moodSearchRange',
        comp:'select',
        options: [
            {label:'低分(1-3分)',value:'1-3'},
            {label:'中分(4-6分)',value:'4-6'},
            {label:'高分(7-10分)',value:'7-10'},
        ]
    } 
]
const handleSearch=async(formData:any)=>{
     const params = {
        ...pagination,
        ...formData
    }
    const{records, total} = await getEmotionLogPage(params) as any
    tableData.value=records
    pagination.total=total
}
onMounted(()=>{
    handleSearch({})
    console.log(tableData.value)
})
</script>