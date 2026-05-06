<template>
    <div class="navbar">
        <div class="left">
            <el-button @click="handleCollapse">
                <el-icon><Expand/></el-icon>
            </el-button>
            <div class="page-title">心屿 Mind Isle</div>
        </div>
        <div class="right">
 <el-dropdown @command="handleCommand">
    <span class="el-dropdown-link">
        <img src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" alt="">
      <span>Admin</span>
      <el-icon class="el-icon--down">
        <arrow-down />
      </el-icon>
    </span>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item>Action 1</el-dropdown-item>
        <el-dropdown-item>Action 2</el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useAdminStore } from '@/stores/admin';
const store = useAdminStore()
const handleCollapse = () => {
    store.toggleCollapse()
}
const handleCommand = (command: any) => {
    console.log(command)
    if(command === 'loginout'){

    }
   
}
</script>

<style scoped lang="scss">
.navbar{
    padding: 10px;
    display: flex;
    justify-content: space-between;
    height: 68px;
    width: 100%;
    border-bottom: 1px solid #e4e7ed; 
    .left {
        display: flex;
        align-items: center;
        .page-title{
        margin-left: 12px;
        font-weight: bold;
        font-size: 20px;
        }
    }
    .right{
        display: flex;
        align-items: center;
        img{
            width: 46px;
            height: 46px;
            border-radius: 50%;
        }   
        .el-dropdown-link{
            display: flex;
            align-items: center;
            gap: 10px;
        }
    }
}
</style>