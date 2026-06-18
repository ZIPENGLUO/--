<template>
  <div class="frontend-layout">
    <div class="navbar-container">
      <div class="brand-section">
        <img :src="logo" alt="" width="50px" height="50px" class="brand-logo" />
        <div class="brand-text">mind isle</div>
      </div>
      <div class="nav-section">
        <router-link to="/">首页</router-link>
        <router-link to="/Communicate" class="nav-link" v-if="isLoggedIn">AI咨询</router-link>
        <router-link to="/EmotionDiary" class="nav-link" v-if="isLoggedIn">情绪日记</router-link>
        <router-link to="/knowledgebase" class="nav-link">心理知识</router-link>
        <el-button class="logout-btn" v-if="isLoggedIn" @click="handleLogout">退出登录</el-button>
        <template v-else>
          <router-link to="/auth/login" class="login-btn">登录</router-link>
          <router-link to="/auth/register" class="register-btn">
            <el-button type="primary">注册</el-button>
          </router-link>
        </template>
      </div>
    </div>
    <div class="main-content">
      <router-view />
    </div>
    <div class="footer-container">
      <p>&copy;2026 心理健康AI助手. All rights reserved .</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { ElMessage } from "element-plus";
import { logout } from "@/api/admin";

const logo = new URL("@/assets/logo.png", import.meta.url).href;
const isLoggedIn = ref(false);
const router = useRouter();
onMounted(() => {
  if (localStorage.getItem("token")) {
    isLoggedIn.value = true;
  }
});
const handleLogout = () => {
  logout().then(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("userInfo");
    isLoggedIn.value = false;
    ElMessage({
      type: "success",
      message: "退出登录成功",
    });
    router.push("/home");
  });
};
</script>

<style lang="less" scoped>
.frontend-layout {
  background-color: #fff;
  display: flex;
  flex-direction: column;
  min-height: 100vh;

  .navbar-container {
    max-width: 1200px;
    width: 100%;
    margin: 0 auto;
    padding: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .brand-section {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      .brand-logo {
        border-radius: 50%;
      }
      .brand-text {
        font-size: 24px;
        font-weight: bold;
        color: #333;
      }
    }
    .nav-section {
      display: flex;
      align-items: center;
      gap: 40px;
      .nav-link {
        color: #4b5563;
        font-size: 16px;
        font-weight: 500;
        &:hover {
          color: #4a90e2;
        }
      }
    }
  }

  .main-content {
    flex: 1;
  }

  .footer-container {
    background: #1f2937;
    color: white;
    padding: 15px 0;
    margin-top: auto;
    display: flex;
    align-items: center;
    justify-content: center;
    .footer-bottom {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 10px;
      text-align: center;
    }
  }
}
</style>
