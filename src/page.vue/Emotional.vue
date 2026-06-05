<template>
  <div>
    <PageHeader title="情绪日志" />
    <TableSearch :formItems="formItem" @search="handleSearch" />
    <el-table :data="tableData" style="width: 100%">
      <el-table-column prop="id" label="ID" min-width="50" />
      <el-table-column label="用户" min-width="50">
        <template #default="scope">
          <el-avatar>{{ scope.row.nickname }}</el-avatar>
        </template>
      </el-table-column>
      <el-table-column prop="diaryDate" label="记录日期" min-width="60" />
      <el-table-column label="情绪评分">
        <template #default="scope">
          <el-rate v-model="scope.row.moodScore" :max="10" disabled />
        </template>
      </el-table-column>
      <el-table-column label="生活指标" min-width="50">
        <template #default="scope">
          <div>睡眠:{{ scope.row.sleepQuality }}/5</div>
          <div>压力:{{ scope.row.stressLevel }}/5</div>
        </template>
      </el-table-column>
      <el-table-column prop="emotionTriggers" label="情绪触发因素" min-width="40" />
      <el-table-column prop="diaryContentPreview" label="日记内容" min-width="100" />
      <el-table-column label="操作" min-width="100">
        <template #default="scope">
          <el-button type="primary" text @click="viewSessiondetail(scope.row)">查看</el-button>
          <el-button type="danger" text @click="deleteSession(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog v-model="dialogVisible" title="详情" width="80%">
      <div class="detail-section" v-if="currentDetail">
        <h4>用户信息</h4>
        <el-descriptions :column="2" border>
          <el-descriptions-item label="用户名">{{ currentDetail.username }}</el-descriptions-item>
          <el-descriptions-item label="昵称">{{ currentDetail.nickname }}</el-descriptions-item>
          <el-descriptions-item label="用户ID">{{ currentDetail.userId }}</el-descriptions-item>
          <el-descriptions-item label="记录时间">{{ currentDetail.diaryDate }}</el-descriptions-item>
        </el-descriptions>
      </div>
      <div class="detail-section" v-if="currentDetail">
        <h4>情绪信息</h4>
        <el-descriptions :column="2" border>
          <el-descriptions-item label="情绪得分"
            ><el-rate v-model="currentDetail.moodScore" :max="10" disabled
          /></el-descriptions-item>
          <el-descriptions-item label="情绪标签"
            ><el-tag :type="getEmotionTagType(currentDetail.dominantEmotion || '')">{{
              currentDetail.dominantEmotion
            }}</el-tag></el-descriptions-item
          >
          <el-descriptions-item label="睡眠质量">{{ currentDetail.sleepQuality || "-" }}/5</el-descriptions-item>
          <el-descriptions-item label="压力水平">{{ currentDetail.stressLevel || "-" }}/5</el-descriptions-item>
        </el-descriptions>
      </div>
      <div class="detail-section" v-if="currentDetail">
        <h4>日记内容</h4>
        <el-descriptions :column="1" border>
          <el-descriptions-item label="情绪触发因素">{{ currentDetail.emotionTriggers || "无" }}</el-descriptions-item>
          <el-descriptions-item label="日记内容">{{ currentDetail.diaryContent || "无" }}</el-descriptions-item>
        </el-descriptions>
      </div>
      <div class="detail-section" v-if="aidata">
        <h4>AI分析</h4>
        <div class="ai-analysis-result">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="主要情绪"
              ><el-tag :type="getAiEmotionTagType(aidata.primaryEmotion)">{{
                aidata.primaryEmotion
              }}</el-tag></el-descriptions-item
            >
            <el-descriptions-item label="情绪强度"
              ><el-progress
                :percentage="aidata.emotionScore"
                :color="getEmotionScoreColor(aidata.emotionScore)"
                :stroke-width="8"
              ></el-progress
            ></el-descriptions-item>
            <el-descriptions-item label="风险等级"
              ><el-tag :type="getRiskLevelTagType(aidata.riskLevel)">{{
                getRiskLevelText(aidata.riskLevel)
              }}</el-tag></el-descriptions-item
            >
            <el-descriptions-item label="情绪性质">
              <el-tag :type="aidata.isNegative ? 'danger' : 'success'">{{
                aidata.isNegative ? "负面" : "正面"
              }}</el-tag>
            </el-descriptions-item>
          </el-descriptions>

          <div class="ai-suggestion-section">
            <h4>专业建议</h4>
            <div class="suggestion-content" v-if="aidata">
              {{ aidata.suggestion }}
            </div>
          </div>
          <div class="ai-suggestion-section">
            <h4>风险描述</h4>
            <div class="risk-content" v-if="aidata">
              {{ aidata.riskDescription }}
            </div>
          </div>
          <div class="ai-improvement-section">
            <h4>改善建议</h4>
            <ul class="improvement-list" v-if="aidata">
              <li v-for="(item, index) in aidata.improvementSuggestions" :key="index">{{ item }}</li>
            </ul>
          </div>
          <div class="detail-section">
            <h4>时间信息</h4>
            <el-descriptions :column="2" border:true>
              <el-descriptions-item label="记录时间">{{ currentDetail.createdAt }}</el-descriptions-item>
              <el-descriptions-item label="更新时间">{{ currentDetail.updatedAt }}</el-descriptions-item>
            </el-descriptions>
          </div>
        </div>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import PageHeader from "@/components/PageHeader.vue";
import TableSearch from "@/components/TableSearch.vue";
import { getEmotionLogPage, deleteEmotionLog } from "@/api/admin";
import { ref, reactive, onMounted } from "vue";
import { ElMessageBox } from "element-plus";
import type { EmotionalDiaryItem, FormItem, AIEmotionAnalysisResult } from "@/types";

const getEmotionTagType = (emotion: string) => {
  const emotionTypes: Record<string, string> = {
    快乐: "success",
    平静: "info",
    兴奋: "warning",
    愤怒: "danger",
    悲伤: "info",
    焦虑: "warning",
  };
  return emotionTypes[emotion] || "info";
};

const getAiEmotionTagType = (emotion: string) => {
  const emotionTagMap: Record<string, string> = {
    快乐: "success",
    平静: "success",
    兴奋: "warning",
    满足: "success",
    愤怒: "danger",
    悲伤: "info",
    焦虑: "warning",
    恐惧: "danger",
    沮丧: "info",
    压力: "warning",
  };
  return emotionTagMap[emotion] || "info";
};

const getEmotionScoreColor = (score: number) => {
  if (score >= 80) return "#f56c6c";
  if (score >= 60) return "#e6a23c";
  if (score >= 40) return "#909399";
  return "#67c23a";
};

const getRiskLevelTagType = (riskLevel: number) => {
  const riskTagMap: Record<number, string> = {
    0: "success",
    1: "info",
    2: "warning",
    3: "danger",
  };
  return riskTagMap[riskLevel] || "info";
};

const getRiskLevelText = (riskLevel: number) => {
  const riskTextMap: Record<number, string> = {
    0: "正常",
    1: "关注",
    2: "预警",
    3: "危机",
  };
  return riskTextMap[riskLevel] || "未知风险等级";
};

const tableData = ref<EmotionalDiaryItem[]>([]);
const pagination = reactive({
  currentPage: 1,
  size: 10,
  total: 0,
});
const formItem: FormItem[] = [
  {
    label: "用户ID",
    prop: "userId",
    comp: "input",
    placeholder: "请输入用户ID",
  },
  {
    label: "情绪",
    prop: "moodSearchRange",
    comp: "select",
    options: [
      { label: "低分(1-3分)", value: "1-3" },
      { label: "中分(4-6分)", value: "4-6" },
      { label: "高分(7-10分)", value: "7-10" },
    ],
  },
];
const handleSearch = async (formData: Record<string, any> = {}) => {
  const params = {
    ...pagination,
    ...formData,
  };
  const { records, total } = await getEmotionLogPage(params);
  tableData.value = records;
  pagination.total = total;
};
onMounted(() => {
  handleSearch();
});
//弹窗
const dialogVisible = ref(false);
const currentDetail = ref<EmotionalDiaryItem>({
  id: 0,
  userId: 0,
  username: "",
  nickname: "",
  diaryDate: "",
  moodScore: 0,
  dominantEmotion: "",
  emotionTriggers: "",
  diaryContent: "",
  diaryContentPreview: "",
  sleepQuality: 0,
  stressLevel: 0,
  createdAt: "",
  updatedAt: "",
  hasAiEmotionAnalysis: false,
  aiAnalysisStatus: "",
  contentLength: 0,
  aiEmotionAnalysis: "",
});
const aidata = ref<AIEmotionAnalysisResult | null>(null);
const viewSessiondetail = (row: EmotionalDiaryItem) => {
  currentDetail.value = row;
  if (row.aiEmotionAnalysis) {
    aidata.value = JSON.parse(row.aiEmotionAnalysis);
  } else {
    aidata.value = null;
  }
  dialogVisible.value = true;
};
const deleteSession = (row: EmotionalDiaryItem) => {
  ElMessageBox.confirm("此操作将永久删除该记录，是否继续？", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  }).then(async () => {
    await deleteEmotionLog(row.id);
    handleSearch();
  });
};
</script>

<style scoped lang="scss">
.detail-content {
  .detail-section {
    margin-bottom: 24px;

    h4 {
      margin: 0 0 16px 0;
      color: #303133;
      font-size: 16px;

      i {
        margin-right: 8px;
        color: #409eff;
      }
    }
  }
}
.ai-analysis-status {
  .ai-status-tag {
    margin-bottom: 4px;

    i {
      margin-right: 4px;
    }
  }

  .ai-analysis-preview {
    font-size: 11px;
    color: #909399;
    margin-top: 2px;
  }
}

.ai-analysis-result {
  .ai-keywords-section,
  .ai-suggestion-section,
  .ai-risk-section,
  .ai-improvements-section {
    margin-top: 16px;
    padding: 12px;
    background-color: #f8f9fa;
    border-radius: 4px;

    h5 {
      margin: 0 0 8px 0;
      color: #606266;
      font-size: 14px;
      font-weight: 600;

      i {
        margin-right: 6px;
        color: #909399;
      }
    }
  }

  .keywords-container {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;

    .keyword-tag {
      background-color: #e1f3d8;
      color: #67c23a;
      border-color: #b3d8a4;
    }
  }

  .suggestion-content,
  .risk-content {
    line-height: 1.6;
    color: #606266;
    background-color: white;
    padding: 8px;
    border-radius: 4px;
    border: 1px solid #ebeef5;
  }

  .improvement-list {
    margin: 0;
    padding-left: 20px;

    li {
      margin-bottom: 4px;
      color: #606266;
      line-height: 1.5;
    }
  }

  .ai-analysis-meta {
    margin-top: 16px;
    padding-top: 12px;
    border-top: 1px solid #ebeef5;

    .analysis-time {
      margin: 0;
      font-size: 12px;
      color: #909399;

      i {
        margin-right: 4px;
      }
    }
  }

  .el-progress {
    .el-progress__text {
      font-size: 12px !important;
    }
  }
}
</style>
