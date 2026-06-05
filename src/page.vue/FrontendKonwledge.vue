<template>
  <div class="knowledge-container">
    <div class="header-section">
      <div class="header-content">
        <el-image :src="bookImg" style="width: 60px; height: 60px" />
      </div>
    </div>
    <div class="content">
      <!-- 1. 推荐阅读侧边栏 -->
      <div class="recommend-section">
        <div class="section-title">推荐阅读</div>
        <div class="recommend-list">
          <div class="recommend-item" v-for="item in recommendList" :key="item.id" @click="handleArticleClick(item.id)">
            <h4>{{ item.title }}</h4>
            <p class="read-count">
              <el-icon><Histogram /></el-icon>
              <span>{{ item.readCount }} 次阅读</span>
            </p>
          </div>
        </div>
      </div>
      <div class="article-list">
        <div class="article-item" v-for="item in articleList" :key="item.id" @click="handleArticleClick(item.id)">
          <el-image :src="getImage(item.coverImage)" :style="{ width: '240px', height: '150px', borderRadius: '8px' }">
            <template #error>
              <div class="image-placeholder">
                <el-image
                  :src="defaultCover"
                  style="width: 240px; height: 150px; object-fit: cover; border-radius: 8px"
                />
              </div>
            </template>
          </el-image>
          <div class="info">
            <div class="title">
              <h3>{{ item.title }}</h3>
              <el-tag plain type="primary">{{ item.categoryName }}</el-tag>
            </div>
            <div :style="{ marginTop: '10px', display: 'flex', gap: '20px' }">
              <div class="flex-box">
                <el-icon><Avatar /></el-icon>
                <span>{{ item.authorName }}</span>
              </div>
              <div class="flex-box">
                <el-icon><Timer /></el-icon>
                <span>{{ dayjs(item.updatedAt).format("YYYY-MM-DD") }}</span>
              </div>
            </div>
            <div :style="{ marginTop: '10px' }">
              <div class="flex-box">
                <el-icon><Platform /></el-icon>
                <span>观看人数:{{ item.readCount }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="pagination-wrapper">
      <el-pagination
        style="margin-top: 20px"
        :page-size="pagination.size"
        :total="pagination.total"
        @current-change="handleChange"
        layout="prev, pager, next"
      ></el-pagination>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, reactive, onMounted } from "vue";
import bookImg from "@/assets/book.png";
import { getRecommendList } from "@/api/user";
import { Histogram, Platform, Avatar, Timer } from "@element-plus/icons-vue";
import { useRouter } from "vue-router";
import { dayjs } from "element-plus";
import type { ArticleList, ArticleItem } from "@/types";

const router = useRouter();

const defaultCover = "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&auto=format&fit=crop&q=80";

const recommendList = ref<ArticleItem[]>([]);
const pagination = reactive({
  currentPage: 1,
  size: 5,
  total: 0,
});
const articleList = ref<ArticleItem[]>([]);

const getPageList = () => {
  const params = {
    sortField: "publishedAt",
    sortOrder: "desc",
    ...pagination,
  };
  getRecommendList(params).then((res: ArticleList) => {
    articleList.value = res.records;
    pagination.total = res.total;
  });
};
const getImage = (url: string) => {
  return url ? "http://159.75.169.224:1235" + url : defaultCover;
};
const handleChange = (page: number) => {
  pagination.currentPage = page;
  getPageList();
};

//处理文章点击事件
const handleArticleClick = (id: string | number) => {
  router.push(`/knowledgebase/article/${id}`);
};

onMounted(() => {
  getPageList();
  //获取推荐列表
  const params = {
    sortField: "readCount",
    sortOrder: "desc",
    current: 1,
    size: 5,
  };
  //获取推荐列表
  getRecommendList(params).then((res) => {
    recommendList.value = res.records;
  });
});
</script>

<style scoped lang="scss">
.knowledge-container {
  background: linear-gradient(135deg, #fafbfc 0%, #f7f9fc 50%, #f2f6fa 100%);
  .flex-box {
    display: flex;
    align-items: center;
    span {
      margin-left: 10px;
    }
  }
  .header-section {
    background: linear-gradient(135deg, #f59e0b 0%, #8b5cf6 100%);
    color: white;
    padding: 48px;
    .header-content {
      display: flex;
      align-items: center;
      gap: 12px;
    }
  }
  .content {
    display: flex;
    gap: 20px;
    margin: 0 auto;
    width: 1200px;
    padding: 20px;
    .recommend-section {
      width: 280px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
      padding: 15px;
      height: fit-content;
      .section-title {
        font-size: 15px;
        font-weight: 600;
        color: #374151;
        margin-bottom: 15px;
        display: flex;
        align-items: center;
        gap: 5px;
      }
      .recommend-list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        .recommend-item {
          border-left: 4px solid #f59e0b;
          padding-left: 10px;
          cursor: pointer;
          transition: all 0.2s ease;

          &:hover {
            transform: translateX(3px);
          }

          h4 {
            margin: 0;
            font-size: 13px;
            color: #1f2937;
            font-weight: 500;
            line-height: 1.4;
            /* 限制标题最多显示两行，超出显示省略号，决不横向或纵向撑破卡片 */
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            overflow: hidden;
          }

          .read-count {
            margin-top: 8px; /* 紧凑布局 */
            font-size: 12px;
            color: #6b7280;
            display: flex;
            align-items: center;
            gap: 10px;
          }
        }
      }
    }
    .article-list {
      flex: 1;
      .article-item {
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
        padding: 15px;
        margin-bottom: 20px;
        display: flex;
        .info {
          margin-left: 20px;
          .title {
            display: flex;
            align-items: center;
            gap: 10px;
          }
        }
      }
    }
  }
  .pagination-wrapper {
    display: flex;
    justify-content: center;
    padding-bottom: 30px;
  }
}
</style>
