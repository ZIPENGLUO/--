<template>
  <div class="not-found-container">
    <div class="background-glows">
      <div class="glow glow-1"></div>
      <div class="glow glow-2"></div>
    </div>
    
    <div class="glass-card animate-fade-in">
      <div class="error-illustration">
        <!-- 精美的前端 SVG 动画插图 -->
        <svg viewBox="0 0 200 200" class="svg-404">
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#8b5cf6;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#ec4899;stop-opacity:1" />
            </linearGradient>
            <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#3b82f6;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#8b5cf6;stop-opacity:1" />
            </linearGradient>
          </defs>
          <!-- 悬浮的小岛 -->
          <path d="M 30,130 Q 100,100 170,130 Q 100,160 30,130 Z" fill="url(#grad2)" class="floating-island" />
          <path d="M 50,130 Q 100,115 150,130 Q 100,145 50,130 Z" fill="#ffffff" opacity="0.1" />
          <!-- 宇航员/灯塔/指南针抽象元素 -->
          <circle cx="100" cy="80" r="25" fill="url(#grad1)" class="glowing-orb" />
          <!-- 404 文字浮动 -->
          <text x="100" y="90" class="text-404">404</text>
          <!-- 星星 -->
          <circle cx="40" cy="50" r="1.5" fill="#fff" opacity="0.8" class="star star-1" />
          <circle cx="160" cy="60" r="2" fill="#fff" opacity="0.5" class="star star-2" />
          <circle cx="70" cy="30" r="1" fill="#fff" opacity="0.9" class="star star-3" />
          <circle cx="130" cy="40" r="1.5" fill="#fff" opacity="0.7" class="star star-4" />
        </svg>
      </div>

      <h1 class="title">页面不小心走丢了</h1>
      <p class="description">您访问的页面不存在或已被移除。让我们带您回到安全的港湾。</p>
      
      <div class="actions">
        <el-button type="primary" class="btn-home" @click="goHome">
          <el-icon class="btn-icon"><HomeFilled /></el-icon>
          返回首页
        </el-button>
        <el-button class="btn-back" @click="goBack">
          <el-icon class="btn-icon"><Back /></el-icon>
          返回上一页
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import { HomeFilled, Back } from "@element-plus/icons-vue";

const router = useRouter();

const goHome = () => {
  router.push("/");
};

const goBack = () => {
  router.back();
};
</script>

<style scoped lang="scss">
.not-found-container {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  width: 100vw;
  background-color: #0b0f19;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  overflow: hidden;
}

/* 霓虹发光背景 */
.background-glows {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
  
  .glow {
    position: absolute;
    border-radius: 50%;
    filter: blur(120px);
    opacity: 0.15;
  }
  
  .glow-1 {
    top: 20%;
    left: 20%;
    width: 400px;
    height: 400px;
    background: #8b5cf6;
  }
  
  .glow-2 {
    bottom: 20%;
    right: 20%;
    width: 450px;
    height: 450px;
    background: #ec4899;
  }
}

/* 玻璃拟态卡片 */
.glass-card {
  position: relative;
  z-index: 2;
  width: 90%;
  max-width: 500px;
  padding: 40px 30px;
  background: rgba(17, 24, 39, 0.7);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
  text-align: center;
}

/* SVG 插图动画 */
.error-illustration {
  margin-bottom: 24px;
  display: flex;
  justify-content: center;
  
  .svg-404 {
    width: 100%;
    max-width: 220px;
    height: auto;
  }
  
  .floating-island {
    animation: floatIsland 6s ease-in-out infinite;
  }
  
  .glowing-orb {
    animation: floatOrb 6s ease-in-out infinite;
    filter: drop-shadow(0 0 10px rgba(139, 92, 246, 0.6));
  }
  
  .text-404 {
    font-size: 28px;
    font-weight: 800;
    fill: #ffffff;
    text-anchor: middle;
    letter-spacing: 2px;
    animation: floatText 6s ease-in-out infinite;
    user-select: none;
    pointer-events: none;
  }
  
  .star {
    animation: blink 3s ease-in-out infinite;
  }
  
  .star-1 { animation-delay: 0.5s; }
  .star-2 { animation-delay: 1.2s; }
  .star-3 { animation-delay: 0.2s; }
  .star-4 { animation-delay: 1.8s; }
}

.title {
  font-size: 24px;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 12px 0;
  letter-spacing: 0.5px;
}

.description {
  font-size: 15px;
  line-height: 1.6;
  color: #9ca3af;
  margin: 0 0 32px 0;
  padding: 0 10px;
}

/* 操作按钮 */
.actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  
  @media (min-width: 480px) {
    flex-direction: row;
    justify-content: center;
  }
  
  .el-button {
    height: 44px;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 600;
    transition: all 0.3s ease;
    margin: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }
  
  .btn-home {
    background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
    border: none;
    color: #ffffff;
    flex: 1;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(139, 92, 246, 0.4);
      opacity: 0.95;
    }
    
    &:active {
      transform: translateY(0);
    }
  }
  
  .btn-back {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: #d1d5db;
    flex: 1;
    
    &:hover {
      background: rgba(255, 255, 255, 0.08);
      color: #ffffff;
      border-color: rgba(255, 255, 255, 0.2);
    }
  }
  
  .btn-icon {
    font-size: 16px;
  }
}

/* 动画定义 */
@keyframes floatIsland {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(4px); }
}

@keyframes floatOrb {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-6px) scale(1.03); }
}

@keyframes floatText {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

@keyframes blink {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 1; }
}

.animate-fade-in {
  animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
