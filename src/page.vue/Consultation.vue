<template>
  <div>
    <PageHeader title="咨询记录" />
    <el-table :data="tableData" style="width: 100%">
      <el-table-column label="用户ID" width="100">
        <template #default="scope">
          <el-avatar>{{ scope.row.userNickname }}</el-avatar>
        </template>
      </el-table-column>
      <el-table-column label="情绪日志" >
        <template #default="scope">
          <div class="session-title">{{ scope.row.sessionTitle }}</div>
          <div class="session-preview">{{ scope.row.lastMessageContent }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="messageCount" label="消息数" width="100" />
      <el-table-column prop="createTime" label="创建时间" width="200" />
      <el-table-column label="操作" width="100">
        <template #default="scope">
          <el-button type="primary" text @click="viewSessiondetail">详情</el-button>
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
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive, onMounted } from "vue";
import PageHeader from "@/components/PageHeader.vue";
import { getConversationPage } from "@/api/admin";
const tableData = ref([]);
const pagination = reactive({
  currentPage: 1,
  size: 10,
  total: 0,
});

const viewSessiondetail = () => {
  console.log("点击了详情按钮");
};
const handleSearch=async () => {
  const data: any = await getConversationPage(pagination);
  const { records, total } = data;
  tableData.value = records;
  pagination.total = total;
  console.log("data", data);
}
const handleCurrentChange=(page:number)=>{
    pagination.currentPage=page
    handleSearch()
}
onMounted(() =>{
    handleSearch()
})
</script>
