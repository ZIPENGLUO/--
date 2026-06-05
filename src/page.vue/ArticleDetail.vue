<template>
  <div class="articleDetail-container">
    <div class="header-section">
      <div class="header-container">
        <el-image :src="bookImg" style="width: 60px; height: 60px"></el-image>
        <h1>知识文章详情</h1>
      </div>
    </div>
    <div class="content">
      <div class="diary-card">
        <p class="title">文章信息</p>
        <div class="sub-title">
          <el-tag size="large" class="category-tag">{{ articleDetail?.categoryName }}</el-tag>
          <div class="flex-box">
            <el-icon><Calendar /></el-icon>
            <span>{{ dayjs(articleDetail?.createdAt).format("YYYY-MM-DD") }}</span>
          </div>
        </div>
        <h1 class="article-title">{{ articleDetail?.title }}</h1>
        <div class="summary-content" v-if="articleDetail?.summary">
          <p>{{ articleDetail?.summary }}</p>
        </div>
        <div class="flex-box" :style="{ marginTop: '20px' }">
          <div class="item flex-box">
            <el-icon><Avatar /></el-icon>
            <span>{{ articleDetail?.authorName }}</span>
          </div>
          <div class="item flex-box">
            <el-icon><Platform /></el-icon>
            <span>{{ articleDetail?.readCount }}</span>
          </div>
        </div>
        <div class="content-wrapper" v-html="articleDetail?.content" style="margin-top: 30px"></div>
        <div class="tags-content" v-if="articleDetail?.tags">
          <p class="tags-title">标签</p>
          <div class="tags-list">
            <el-tag
              size="small"
              v-for="tag in typeof articleDetail.tags === 'string'
                ? articleDetail.tags.split(',').filter(Boolean)
                : articleDetail.tags"
              :key="tag"
              type="info"
            >
              {{ tag }}
            </el-tag>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import bookImg from "@/assets/book.png";
import { ref, onMounted } from "vue";
import { getKnowledgeDetail } from "@/api/user";
import { dayjs } from "element-plus";
import type { ArticleDetail } from "@/types";

// 使用 TS 泛型风格声明 defineProps，让 id 的类型严格为 string
const props = defineProps<{
  id: string;
}>();

// 使用 Partial 包裹类型，这样初始值允许为空对象 {}
const articleDetail = ref<Partial<ArticleDetail>>({});

onMounted(() => {
  // 因为 props.id 被严格限制为 string，传给 getKnowledgeDetail 将不再报错
  getKnowledgeDetail(props.id).then((res) => {
    articleDetail.value = res as any as ArticleDetail;
  });
});
</script>
<style scoped lang="scss">
.articleDetail-container {
  background: linear-gradient(135deg, #fafbfc 0%, #f7f9fc 50%, #f2f6fa 100%);
  .flex-box {
    display: flex;
    align-items: center;
    .item {
      margin-right: 20px;
      span {
        margin-left: 5px;
      }
    }
  }
  .header-section {
    background: linear-gradient(135deg, #f59e0b 0%, #8b5cf6 100%);
    color: white;
    padding: 48px;
    height: 200px;
    .header-content {
      display: flex;
      align-items: center;
      gap: 12px;
    }
  }
  .content {
    margin: 0 auto;
    width: 980px;
    padding: 20px;
    .diary-card {
      margin-bottom: 20px;
      background: white;
      border-radius: 10px;
      padding: 20px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
      .title {
        margin-bottom: 15px;
        font-size: 20px;
        font-weight: 600;
        color: #374151;
      }
      .sub-title {
        margin-top: 20px;
        display: flex;
        align-items: center;
        .category-tag {
          margin-right: 20px;
        }
      }
      .article-title {
        font-size: 28px;
        font-weight: bold;
        color: #111827;
        margin-top: 30px;
        margin-bottom: 10px;
      }
      .summary-content {
        background: rgba(126, 211, 33, 0.1);
        border-left: 4px solid #7ed321;
        padding: 10px 15px;
        border-radius: 0 8px 8px 0;
        position: relative;
      }
      .content-wrapper {
        font-size: 15px;
        color: #374151;
        :deep(p) {
          margin-bottom: 10px;
        }
        :deep(h1),
        :deep(h2),
        :deep(h3),
        :deep(h4),
        :deep(h5),
        :deep(h6) {
          margin: 15px 0 10px;
          color: #111827;
          font-weight: 600;
        }
        :deep(h2) {
          font-size: 15px;
          border-bottom: 2px solid #e5e7eb;
          padding-bottom: 5px;
        }
        :deep(h3) {
          font-size: 13px;
        }
        :deep(ul),
        :deep(ol) {
          padding-left: 15px;
          margin-bottom: 10px;
        }
        :deep(li) {
          margin-bottom: 5px;
        }
      }
      .tags-content {
        margin-top: 20px;
        padding-top: 15px;
        border-top: 1px solid #e5e7eb;
        .tags-title {
          margin-bottom: 10px;
          font-size: 14px;
          font-weight: 600;
          color: #374151;
        }
        .tags-list {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
      }
    }
  }
}
</style>
