<template>
  <div class="home-container">
    <div class="content">
      <div class="text">
        <h2>你的情绪，值得被看见</h2>
        <h3>智能心理健康陪伴</h3>
        <p>与AI伙伴深入对话</p>
        <p>开启自我关怀之旅</p>
        <div class="btn-container">
          <el-button @click="router.push('/Communicate')">开始对话</el-button>
          <el-button @click="router.push('/EmotionDiary')">记录心情</el-button>
        </div>
      </div>
      <div class="logo">
        <img :src="logo" alt="" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import router from "@/router";

const logo = new URL("../assets/logo2.png", import.meta.url).href;
</script>

<style lang="less" scoped>
.home-container {
  width: 100%;
  height: 100vh;
  background-color: #f5f5f5;
}
.content {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.text {
  width: 50%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.btn-container {
  margin-top: 20px;
  display: flex;
  gap: 20px;
}
.logo {
  width: 20%;
  height: 20%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 20%;
}
</style>
