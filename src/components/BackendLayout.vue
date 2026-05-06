<template>
 <div class="backend-layout">
    <el-container class='main-container'>
      <el-aside :width="isCollapse ? '64px' : '264px'">
        <SideBar/>
      </el-aside>
      <el-container>
        <el-header><NavBar/></el-header>
        <el-main class="layout-main">
          <div class="layout-content">
            <router-view></router-view>
          </div>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import SideBar from './Sidebar.vue'
import NavBar from './Navbar.vue'
import { useAdminStore } from '@/stores/admin';
import { computed } from 'vue';
const isCollapse = computed(() => {
    return useAdminStore().isCollapse
})
</script>

<style lang="scss" scoped>
.backend-layout{
    height:100vh;
    .main-container{
        height: 100%;
    }
    .layout-main {
        background-color: #f3f4f6;
        padding: 15px;
    }
    .layout-content {
        background-color: #ffffff; 
        min-height: 100%;
        border-radius: 6px;
        box-shadow: 0 1px 3px rgba(0,0,0,0.05);
        box-sizing: border-box;
        padding: 5px 20px;
    }
}
</style>