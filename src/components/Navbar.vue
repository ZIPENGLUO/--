<template>
  <div class="navbar">
    <div class="left">
      <el-button @click="handleCollapse">
        <el-icon><Expand /></el-icon>
      </el-button>
      <div class="page-title">心屿 Mind Isle</div>
    </div>
    <div class="right">
      <el-dropdown @command="handleCommand">
        <span class="el-dropdown-link">
          <img src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" alt="" />
          <span>Admin</span>
          <el-icon class="el-icon--down">
            <arrow-down />
          </el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="handleCommand('loginout')">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAdminStore } from "@/stores/admin";
import { ElMessageBox } from "element-plus";
import { useRouter } from "vue-router";
import { logout } from "@/api/admin";
const store = useAdminStore();
const router = useRouter();
const handleCollapse = () => {
  store.toggleCollapse();
};
const handleCommand = async (command: string) => {
  if (command === "loginout") {
    try {
      await ElMessageBox.confirm("确定退出登录吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      });
      await logout();
      localStorage.removeItem("token");
      localStorage.removeItem("userInfo");
      router.push("/auth/login");
    } catch (error) {
      if (error === "cancel") {
        return;
      }
      console.error(error);
    }
  }
};
</script>

<style scoped lang="scss">
.navbar {
  padding: 10px;
  display: flex;
  justify-content: space-between;
  height: 68px;
  width: 100%;
  border-bottom: 1px solid #e4e7ed;
  .left {
    display: flex;
    align-items: center;
    .page-title {
      margin-left: 12px;
      font-weight: bold;
      font-size: 20px;
    }
  }
  .right {
    display: flex;
    align-items: center;
    img {
      width: 46px;
      height: 46px;
      border-radius: 50%;
    }
    .el-dropdown-link {
      display: flex;
      align-items: center;
      gap: 10px;
    }
  }
}
</style>
